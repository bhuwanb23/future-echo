import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

import {
  CHAPTERS,
  ENTRY_GUARDS,
  JOURNEY_SCENES,
  LEGAL_TRANSITIONS,
  SCENE_ORDER,
  auditEmotions,
  auditFlow,
  buildRunReport,
  checkEnter,
  checkTransition,
  deriveScene,
  documentedBudget,
  fullBudget,
  judgeCutBudget,
  progressFor,
  type JourneyState,
} from "@/experience/flow";
import {
  VISITS,
  countdownText,
  daysUntil,
  isCapsuleReady,
  returnVisit,
} from "@/experience/return-visit";
import { COPY } from "@/content/copy";
import { timing } from "@/content";

const empty: JourneyState = {
  reflectionComplete: false,
  identityDerived: false,
  futureSelected: false,
  echoComplete: false,
  letterGenerated: false,
  promiseMade: false,
  capsuleSealed: false,
};

const complete: JourneyState = {
  reflectionComplete: true,
  identityDerived: true,
  futureSelected: true,
  echoComplete: true,
  letterGenerated: true,
  promiseMade: true,
  capsuleSealed: true,
};

test("budgets: documented 780s, full 815s, judge cut 480s (2.11)", () => {
  assert.equal(documentedBudget(), 780);
  assert.equal(fullBudget(), 815);
  assert.equal(judgeCutBudget(), 480);
  assert.equal(CHAPTERS.reduce((sum, chapter) => sum + chapter.budgetSeconds, 0), 815);
  assert.equal(CHAPTERS.reduce((sum, chapter) => sum + chapter.judgeCutSeconds, 0), 480);
});

test("audits: no adjacent shared emotion, every journey scene mapped once in order", () => {
  assert.deepEqual(auditEmotions(), []);
  assert.deepEqual(auditFlow(), []);
  assert.equal(CHAPTERS.length, 10);
  assert.deepEqual(
    CHAPTERS.map((chapter) => chapter.scene),
    [...JOURNEY_SCENES],
  );
});

test("transition map: forward chain plus only documented back/reset edges", () => {
  // The full forward chain is legal when every guard is satisfied.
  for (let index = 0; index < JOURNEY_SCENES.length - 1; index += 1) {
    const from = JOURNEY_SCENES[index];
    const to = JOURNEY_SCENES[index + 1];
    assert.equal(checkTransition(from, to, complete).ok, true, `${from} -> ${to}`);
  }

  // Documented back/reset edges.
  assert.equal(checkTransition("reflection", "observatory", empty).ok, true);
  assert.equal(checkTransition("constellation", "reflection", empty).ok, true);
  assert.equal(checkTransition("finale", "return", complete).ok, true);
  assert.equal(checkTransition("return", "finale", complete).ok, true);
  assert.equal(checkTransition("finale", "opening", empty).ok, true);
  assert.equal(checkTransition("return", "opening", empty).ok, true);

  // Everything else is refused, including skipping ahead and unknown scenes.
  assert.equal(checkTransition("opening", "letter", complete).ok, false);
  assert.equal(checkTransition("opening", "finale", complete).ok, false);
  assert.equal(checkTransition("echo", "promise", complete).ok, false);
  assert.equal(checkTransition("opening", "nowhere", complete).code, "unknown_scene");
  assert.equal(checkTransition("finale", "echo", complete).code, "illegal_transition");
});

test("guards fail closed: each scene refuses entry until its prerequisite exists", () => {
  assert.equal(checkEnter("constellation", empty).code, "reflection_incomplete");
  assert.equal(checkEnter("fracture", empty).code, "identity_missing");
  assert.equal(checkEnter("waiting-room", empty).code, "future_not_selected");
  assert.equal(checkEnter("echo", empty).code, "future_not_selected");
  assert.equal(checkEnter("letter", empty).code, "echo_missing");
  assert.equal(checkEnter("promise", empty).code, "letter_missing");
  assert.equal(checkEnter("finale", empty).code, "capsule_missing");
  assert.equal(checkEnter("return", empty).code, "capsule_missing");
  assert.equal(checkEnter("nope", empty).code, "unknown_scene");

  // Guard passes when the prerequisite is present, even mid-journey.
  assert.equal(checkEnter("letter", { ...empty, echoComplete: true }).ok, true);
  assert.equal(checkEnter("constellation", { ...empty, reflectionComplete: true }).ok, true);
  assert.equal(checkEnter("finale", { ...empty, capsuleSealed: true }).ok, true);

  // Every scene has a guard; every legal forward edge's guard is the only gate.
  for (const scene of SCENE_ORDER) {
    assert.equal(typeof ENTRY_GUARDS[scene], "function", scene);
  }
  for (const scene of Object.keys(LEGAL_TRANSITIONS)) {
    assert.ok(SCENE_ORDER.includes(scene as (typeof SCENE_ORDER)[number]), scene);
  }
});

test("deriveScene: resume ladder ends on the return visit for a completed journey", () => {
  assert.equal(deriveScene(empty), "opening");
  assert.equal(deriveScene({ ...empty, reflectionComplete: true }), "constellation");
  assert.equal(deriveScene({ ...empty, identityDerived: true }), "fracture");
  assert.equal(deriveScene({ ...empty, futureSelected: true }), "echo");
  assert.equal(deriveScene({ ...empty, echoComplete: true }), "letter");
  assert.equal(deriveScene({ ...empty, promiseMade: true }), "promise");
  assert.equal(deriveScene(complete), "return");
});

test("progressFor: journey scenes advance monotonically, return stays at the end", () => {
  assert.equal(progressFor("opening"), 0);
  assert.equal(progressFor("finale"), 100);
  assert.equal(progressFor("return"), 100);
  let previous = -1;
  for (const scene of JOURNEY_SCENES) {
    const value = progressFor(scene);
    assert.ok(value >= previous, `${scene} progress regressed`);
    previous = value;
  }
});

test("return visit model: visits advance 1→4, capsule readiness and countdown follow the date", () => {
  const now = new Date("2026-12-11T12:00:00.000Z");

  const first = returnVisit(0, null, now);
  assert.equal(first.visit, 1);
  assert.equal(first.name, "Potential");
  assert.equal(first.mode, "first-journey");

  const futureDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const second = returnVisit(1, futureDate, now);
  assert.equal(second.visit, 2);
  assert.equal(second.name, "Progress");
  assert.equal(second.mode, "early-return");
  assert.equal(second.capsuleReady, false);
  assert.equal(second.daysUntilCapsule, 30);
  assert.ok(countdownText(second).includes("30 days"));

  const pastDate = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
  const ready = returnVisit(2, pastDate, now);
  assert.equal(ready.visit, 3);
  assert.equal(ready.mode, "return");
  assert.equal(ready.capsuleReady, true);
  assert.ok(countdownText(ready).includes("ready to open"));

  const capped = returnVisit(99, pastDate, now);
  assert.equal(capped.visit, 4);
  assert.equal(capped.name, "Legacy");

  assert.equal(VISITS[1].question.length > 0, true);
  assert.equal(daysUntil(null, now), null);
  assert.equal(daysUntil("not-a-date", now), null);
  assert.equal(isCapsuleReady(null, now), false);
  assert.equal(countdownText(returnVisit(1, null, now)), "Your capsule is sealed.");
});

test("run report: measured dwell is compared against documented and judge-cut budgets", () => {
  const within: Partial<Record<(typeof SCENE_ORDER)[number], number>> = {
    opening: 20_000,
    echo: 120_000,
  };
  const report = buildRunReport(within);
  assert.equal(report.measuredSeconds, 140);
  assert.equal(report.documentedBudgetSeconds, 780);
  assert.equal(report.fullBudgetSeconds, 815);
  assert.equal(report.judgeCutBudgetSeconds, 480);
  assert.equal(report.withinJudgeCut, true);

  const over = buildRunReport({ echo: 200_000 });
  assert.equal(over.withinJudgeCut, true); // 200s alone is under the 480s total
  const echoPacing = over.scenes.find((scene) => scene.scene === "echo");
  assert.equal(echoPacing?.overJudgeCut, true);
  assert.equal(echoPacing?.overBudget, true);
  assert.equal(echoPacing?.measuredSeconds, 200);

  assert.equal(buildRunReport({}).measuredSeconds, 0);
});

test("timing: promise and finale holds live in the canonical timing sheet", () => {
  assert.equal(timing.PROMISE_STAR_HOLD_MS, 6000);
  assert.equal(timing.PROMISE_LAUNCH_HOLD_MS, 6000);
  assert.equal(timing.FINALE_OBSERVATORY_MS, 4000);
  assert.equal(timing.FINALE_ENDING_MS, 10000);
});

test("copy: return visit surface exists and stays in voice", () => {
  assert.equal(COPY.return.eyebrow, "Welcome back");
  assert.ok(COPY.return.sealedPromise.length > 0);
  assert.ok(COPY.finale.readEnding.length > 0);
  assert.ok(COPY.finale.beginAgain.length > 0);

  const banned = /\bjourney\b/i;
  for (const value of [
    COPY.return.eyebrow,
    COPY.return.sealedPromise,
    COPY.return.missingHeadline,
    COPY.finale.readEnding,
    COPY.finale.beginAgain,
  ]) {
    assert.ok(!banned.test(value), value);
  }
});

test("reachability: the real Promise scene is wired and the placeholder is gone", () => {
  const orchestrator = readFileSync(
    resolve(process.cwd(), "src/components/narrative/experience-orchestrator.tsx"),
    "utf8",
  );
  assert.ok(orchestrator.includes('import("@/scenes/promise/promise-scene")'));
  assert.ok(orchestrator.includes("ReturnScene"));
  assert.ok(!orchestrator.includes("@/scenes/promise/PromiseScene"));

  assert.equal(existsSync(resolve(process.cwd(), "src/scenes/promise/PromiseScene.tsx")), false);
  assert.equal(existsSync(resolve(process.cwd(), "src/scenes/promise/promise-scene.tsx")), true);
  assert.equal(existsSync(resolve(process.cwd(), "src/scenes/return/ReturnScene.tsx")), true);
  assert.equal(existsSync(resolve(process.cwd(), "src/scenes/promise/capsule-loader.ts")), false);
});
