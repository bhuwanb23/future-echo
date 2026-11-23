import test from "node:test";
import assert from "node:assert/strict";

import { createProfile, validateProfile, createStorage, applyInput } from "./profile.js";
import { buildIdentity, classifyArchetype, analyseFear, buildBecomingProfile } from "./identity.js";
import { listFutures, futureConsequences, getFuture } from "./futures.js";
import { buildEcho, auditEchoPlan, hasBannedContent } from "./echo.js";
import { buildLetter, auditLetter, letterWordCount, LETTER_PARTS } from "./letter.js";
import { suggestPromises, validatePromise } from "./promise.js";
import { capsuleDate, returnVisit, isCapsuleReady } from "./capsule.js";
import {
  advance,
  createMachine,
  deriveState,
  checkEnter,
  auditEmotions,
  auditFlow,
  documentedBudget,
  fullBudget,
  judgeCutBudget,
  STATE_ORDER,
  TransitionError,
  SCREEN_ORDER,
} from "./experience.js";
import { Experience, AI_TRIGGERS } from "./index.js";

const baseInputs = {
  dream: "Build a studio where the work is mine and the people I love can join.",
  fear: "I am afraid of spending years waiting and never finding out if I could.",
  path: "builder",
  habit: "building",
  ageBracket: "25-34",
};

function readyProfile() {
  return applyInput(createProfile(), baseInputs);
}

/* ---------------- profile ---------------- */

test("profile requires exactly the five inputs", () => {
  const empty = validateProfile(createProfile());
  assert.equal(empty.ok, false);
  assert.equal(empty.errors.length, 5);

  const short = validateProfile({ ...readyProfile(), dream: "short" });
  assert.equal(short.ok, false);
  assert.equal(short.errors[0].code, "too_short");

  const badPath = validateProfile({ ...readyProfile(), path: "astronaut" });
  assert.equal(badPath.errors[0].field, "path");

  assert.equal(validateProfile(readyProfile()).ok, true);
});

test("applyInput clamps text to the documented maximum", () => {
  const long = "x".repeat(400);
  const profile = applyInput(createProfile(), { dream: long });
  assert.equal(profile.dream.length, 200);
});

/* ---------------- identity ---------------- */

test("all seven archetypes are reachable", () => {
  const cases = [
    { dream: "Travel the world and see new countries", fear: "Missing out on everything", path: "explorer", habit: "building", expect: "explorer" },
    { dream: "Build a startup and ship a product", fear: "Never launching anything", path: "builder", habit: "building", expect: "builder" },
    { dream: "Write a novel and make art", fear: "Being judged and rejected", path: "creator", habit: "reflecting", expect: "creator" },
    { dream: "Help my community and teach children", fear: "Letting people down", path: "professional", habit: "connecting", expect: "caregiver" },
    { dream: "I want to understand the meaning and purpose of my life", fear: "Living without meaning", path: "student", habit: "learning", expect: "seeker" },
    { dream: "Start over after burnout, a second chance", fear: "Being trapped by the old life", path: "professional", habit: "connecting", expect: "rebuilder" },
    { dream: "Someday I hope to live my dream", fear: "Regret, always later", path: "creator", habit: "avoiding", expect: "dreamer" },
  ];

  for (const item of cases) {
    const result = classifyArchetype(item);
    assert.equal(result.primary, item.expect, "expected " + item.expect + " for " + item.dream);
    assert.notEqual(result.primary, result.secondary);
    for (const score of Object.values(result.scores)) {
      assert.ok(score >= 0 && score <= 100, "scores stay in 0..100");
    }
  }
});

test("identity is deterministic for the same inputs", () => {
  const a = buildIdentity(readyProfile());
  const b = buildIdentity(readyProfile());
  assert.deepEqual(a, b);
});

test("fear profile stays bounded and always yields a readable primary", () => {
  const nonsense = analyseFear({ fear: "zzz qqq", dream: "vvv", archetype: "dreamer" });
  assert.ok(nonsense.confidence[nonsense.primary] >= 52);
  for (const value of Object.values(nonsense.confidence)) {
    assert.ok(value >= 0 && value <= 92);
  }

  const regret = analyseFear({ fear: "I am afraid I will regret never trying", dream: "", archetype: "explorer" });
  assert.equal(regret.primary, "regret");
});

test("becoming profile stays inside 0..100 and produces a stage", () => {
  const becoming = buildBecomingProfile({
    dream: baseInputs.dream,
    path: "builder",
    habit: "building",
    archetype: "builder",
    fearPrimary: "regret",
  });

  for (const key of ["agency", "courage", "alignment", "silence"]) {
    assert.ok(becoming[key] >= 0 && becoming[key] <= 100, key + " in range");
  }
  assert.ok([1, 2, 3, 4].includes(becoming.stage), "stage is inferable from five inputs");

  const avoiding = buildBecomingProfile({ dream: "someday", path: "student", habit: "avoiding", archetype: "dreamer", fearPrimary: "uncertainty" });
  assert.equal(avoiding.stage, 1);
  assert.ok(avoiding.silence > becoming.silence);
});

/* ---------------- futures ---------------- */

test("three futures exist and each changes the letter variant", () => {
  const futures = listFutures();
  assert.equal(futures.length, 3);
  assert.deepEqual(futures.map((f) => f.id), ["familiar", "brave", "waiting"]);

  const identity = buildIdentity(readyProfile());
  const consequences = futureConsequences("brave", identity);
  assert.equal(consequences.letterVariant, "brave");
  assert.ok(consequences.promiseSeeds.length >= 3);
  assert.equal(getFuture("nope"), null);
});

/* ---------------- echo ---------------- */

test("echo plan follows the 6.7 beat structure, never chatty", () => {
  const identity = buildIdentity(readyProfile());
  const plan = buildEcho({ identity, futureId: "brave", profile: readyProfile() });

  assert.equal(plan.turns.length, 9);
  assert.deepEqual(auditEchoPlan(plan), []);
  assert.equal(plan.turns[0].speaker, "Echo");
  assert.equal(plan.turns[3].speaker, "You");
  assert.equal(plan.turns[8].speaker, "Echo");
  // Memory quotes the user's own dream; recognition names the archetype.
  assert.match(plan.turns[1].text, /“Build a studio/);
  assert.match(plan.turns[2].text, /Builder/);

  for (const turn of plan.turns) {
    assert.equal(hasBannedContent(turn.text), false, "banned content in: " + turn.text);
  }
});

test("echo falls back instead of failing when context is missing", () => {
  const plan = buildEcho({ identity: null, futureId: "familiar" });
  assert.deepEqual(auditEchoPlan(plan), []);
  assert.ok(plan.fallbackUsed.length > 0);
});

/* ---------------- letter ---------------- */

test("letter passes its own audit and names the chosen future", () => {
  const identity = buildIdentity(readyProfile());
  const letter = buildLetter({ profile: readyProfile(), identity, futureId: "waiting" });

  assert.deepEqual(auditLetter(letter), []);
  assert.equal(letter.signature, "Your Echo");
  assert.equal(letter.paragraphs.length, 8);
  assert.deepEqual(letter.parts, LETTER_PARTS);
  assert.match(letter.paragraphs[0], /“Build a studio/);
  assert.equal(hasBannedContent(letter.paragraphs.join(" ")), false);
  assert.ok(letterWordCount(letter) >= 400 && letterWordCount(letter) <= 700, String(letterWordCount(letter)));
});

test("letter variant actually changes the letter", () => {
  const profile = readyProfile();
  const identity = buildIdentity(profile);
  const brave = buildLetter({ profile, identity, futureId: "brave" });
  const waiting = buildLetter({ profile, identity, futureId: "waiting" });
  assert.notDeepEqual(brave.paragraphs, waiting.paragraphs);
});

/* ---------------- promise ---------------- */

test("promise suggestions are three, deduped and valid", () => {
  const identity = buildIdentity(readyProfile());
  const suggestions = suggestPromises({ identity, futureId: "brave" });
  assert.equal(suggestions.length, 3);
  assert.equal(new Set(suggestions.map((s) => s.toLowerCase())).size, 3);
  for (const suggestion of suggestions) {
    assert.equal(validatePromise(suggestion).ok, true);
  }

  assert.equal(validatePromise("short").ok, false);
  assert.equal(validatePromise("x".repeat(300)).ok, false);
});

/* ---------------- capsule ---------------- */

test("capsule dates and return visits follow the replay model", () => {
  const now = new Date("2026-11-23T10:00:00Z");
  const in30 = capsuleDate(30, now);
  assert.equal(in30.slice(0, 10), "2026-12-23");

  const profile = { ...readyProfile(), capsuleDate: in30, visits: 1 };
  const visit = returnVisit(profile, now);
  assert.equal(visit.visit, 2);
  assert.equal(visit.name, "Progress");

  assert.equal(isCapsuleReady(in30, now), false);
  assert.equal(isCapsuleReady(in30, new Date("2026-12-24T00:00:00Z")), true);
});

/* ---------------- state machine ---------------- */

test("guards block illegal transitions with precise codes", () => {
  const empty = createProfile();
  const check = checkEnter("ANALYSIS", empty);
  assert.equal(check.ok, false);
  assert.equal(check.code, "reflection_incomplete");

  const machine = createMachine();
  const atReflection = { ...machine, state: "REFLECTION", history: ["ONBOARDING", "REFLECTION"] };

  assert.throws(() => advance(atReflection, empty), (error) => {
    assert.ok(error instanceof TransitionError);
    assert.equal(error.code, "reflection_incomplete");
    return true;
  });

  // With all five inputs the journey may reach ANALYSIS, but no further
  // until the identity engine has actually run.
  const next = advance(atReflection, readyProfile());
  assert.equal(next.state, "ANALYSIS");

  assert.throws(() => advance(next, readyProfile()), (error) => {
    assert.equal(error.code, "identity_missing");
    assert.equal(error.context.from, "ANALYSIS");
    return true;
  });
});

test("advance walks the documented state order", () => {
  const profile = readyProfile();
  let machine = createMachine();

  profile.archetype = buildIdentity(profile);
  profile.futureSelection = "brave";
  profile.echoDialogue = buildEcho({ identity: profile.archetype, futureId: "brave" }).turns;
  profile.letter = buildLetter({ profile, identity: profile.archetype, futureId: "brave" });
  profile.promise = "I will begin before I feel ready.";
  profile.capsuleDate = capsuleDate(30);

  for (let i = 0; i < STATE_ORDER.length - 1; i += 1) {
    machine = advance(machine, profile);
  }

  assert.equal(machine.state, "COMPLETE");
  assert.deepEqual(machine.history, STATE_ORDER);
  assert.throws(() => advance(machine, profile), (error) => error.code === "already_complete");
});

test("deriveState resumes at the furthest legal point", () => {
  const empty = createProfile();
  assert.equal(deriveState(empty), "REFLECTION");

  const inputs = readyProfile();
  assert.equal(deriveState(inputs), "ANALYSIS");

  const identified = { ...inputs, archetype: buildIdentity(inputs) };
  assert.equal(deriveState(identified), "FUTURE_SELECTION");

  const chosen = { ...identified, futureSelection: "familiar" };
  assert.equal(deriveState(chosen), "ECHO");

  const sealed = { ...chosen, promise: "I will keep the small promise.", capsuleDate: capsuleDate(30) };
  assert.equal(deriveState(sealed), "COMPLETE");
});

/* ---------------- architecture audits ---------------- */

test("no consecutive chapters share an emotion (Stage 2.3)", () => {
  assert.deepEqual(auditEmotions(), []);
});

test("every screen is mapped once, in order (Stage 2.1)", () => {
  assert.deepEqual(auditFlow(), []);
  assert.equal(SCREEN_ORDER.length, 16);
});

test("duration budgets are reported honestly", () => {
  assert.equal(documentedBudget(), 780); // the 2.1 table, i.e. 13:00
  assert.equal(fullBudget(), 815); // + ending
  assert.equal(judgeCutBudget(), 480); // 8:00
});

/* ---------------- end-to-end ---------------- */

test("a full journey runs end to end", () => {
  const storage = createStorage(null);
  const exp = new Experience({ storage, now: () => new Date("2026-11-23T10:00:00Z") });

  assert.equal(exp.state, "REFLECTION");

  for (const [key, value] of Object.entries(baseInputs)) exp.setInput(key, value);
  assert.equal(exp.canAnalyse(), true);

  const identity = exp.analyse();
  assert.equal(exp.state, "ANALYSIS");
  assert.equal(identity.primary, "builder");
  assert.ok(exp.narration().includes("Builder"));

  const consequences = exp.chooseFuture("brave");
  assert.equal(consequences.letterVariant, "brave");
  assert.equal(exp.state, "ECHO");

  const plan = exp.startEcho();
  assert.equal(plan.turns.length, 9);

  const letter = exp.writeLetter();
  assert.deepEqual(auditLetter(letter), []);

  const suggestions = exp.suggestPromises();
  assert.equal(suggestions.length, 3);

  assert.throws(() => exp.makePromise("no"), (error) => error.code === "too_short");
  exp.makePromise(suggestions[0]);

  exp.seal(30);
  assert.equal(exp.state, "CAPSULE");

  exp.complete();
  assert.equal(exp.state, "COMPLETE");
  assert.equal(exp.profile.visits, 1);
  assert.equal(exp.profile.completedAt, "2026-11-23T10:00:00.000Z");

  // resume from storage
  const resumed = new Experience({ storage, now: () => new Date("2026-11-23T10:00:00Z") });
  assert.equal(resumed.state, "COMPLETE");
  assert.equal(resumed.profile.promise, suggestions[0]);
});

test("out-of-order calls are refused", () => {
  const exp = new Experience({ storage: createStorage(null) });
  assert.throws(() => exp.startEcho(), (error) => error.code === "future_not_selected");
  assert.throws(() => exp.writeLetter(), (error) => error.code === "echo_missing");
  assert.throws(() => exp.seal(30), (error) => error.code === "promise_missing");
  assert.throws(() => exp.complete(), (error) => error.code === "capsule_missing");
});

test("resetting clears the profile and the machine", () => {
  const exp = new Experience({ storage: createStorage(null) });
  for (const [key, value] of Object.entries(baseInputs)) exp.setInput(key, value);
  exp.reset();
  assert.equal(exp.profile.dream, "");
  assert.equal(exp.state, "ONBOARDING");
});

test("the Echo refuses certainty and life instructions (Stage 5.8)", () => {
  const forbidden = [
    "This will happen.",
    "You should quit your job.",
    "You must leave this relationship.",
    "It will definitely work out.",
  ];
  for (const line of forbidden) {
    assert.equal(hasBannedContent(line), true, line);
  }
  // and the authored library never drifts into that voice
  for (const turn of buildEcho({ identity: buildIdentity(readyProfile()), futureId: "brave" }).turns) {
    assert.equal(hasBannedContent(turn.text), false, turn.text);
  }
});

test("the four AI triggers are exactly four", () => {
  assert.equal(AI_TRIGGERS.length, 4);
  assert.deepEqual(AI_TRIGGERS.map((t) => t.id), [1, 2, 3, 4]);
  for (const trigger of AI_TRIGGERS) {
    assert.ok(trigger.outputs.length >= 1);
  }
  // Stage 5.4 / 2.2: the identity trigger reads all five reflection inputs.
  assert.deepEqual(AI_TRIGGERS[0].inputs, ["dream", "fear", "path", "habit", "ageBracket"]);
});
