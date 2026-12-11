import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

import { NARRATIVE_CONTENT, copy, echo, letters, quoteExcerpt, timing, voice } from "@/content";
import { buildEchoDialogue } from "@/modules/echo/dialogue-engine";
import { classifyFear, getFearBlock } from "@/modules/letters/fear-blocks";
import { normalizeLetterContext, generateLetter } from "@/modules/letters/generate-letter";
import { evaluateLetter } from "@/modules/letters/letter-evaluator";
import type { Archetype, BecomingStage, FearType } from "@/types/identity";
import type { FutureType } from "@/types/experience";

const archetypes: Archetype[] = [
  "dreamer",
  "builder",
  "creator",
  "explorer",
  "seeker",
  "caregiver",
  "rebuilder",
];
const fears: FearType[] = [
  "failure",
  "regret",
  "rejection",
  "uncertainty",
  "mediocrity",
  "wasted-potential",
];
const futures: FutureType[] = ["familiar", "brave", "waiting"];
const stages: BecomingStage[] = [
  "awakening",
  "exploration",
  "commitment",
  "becoming",
  "stewardship",
];
const habits = ["Building", "Learning", "Reflecting", "Connecting", "Avoiding"] as const;

function walkStrings(value: unknown, path = "", skip: ReadonlySet<string> = new Set()): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => walkStrings(item, `${path}[${index}]`, skip));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => {
      const nextPath = path ? `${path}.${key}` : key;
      if (skip.has(nextPath)) return [];
      return walkStrings(child, nextPath, skip);
    });
  }
  return [];
}

test("letter matrix: all 630 profiles produce a valid, in-target letter", () => {
  let combos = 0;
  let min = Infinity;
  let max = 0;

  for (const archetype of archetypes) {
    for (const fearType of fears) {
      for (const selectedFuture of futures) {
        for (const becomingStage of stages) {
          const context = normalizeLetterContext({
            dream: "Build a studio where the work is mine",
            fear: "Waiting years and never finding out",
            fearType,
            archetype,
            becomingStage,
            selectedFuture,
            path: "Builder",
            habit: habits[combos % habits.length],
          });
          const letter = generateLetter(context);
          const evaluation = evaluateLetter(letter, context);

          assert.deepEqual(
            evaluation.issues,
            [],
            `${archetype}/${fearType}/${selectedFuture}/${becomingStage}: ${evaluation.issues.join(" ")}`,
          );
          assert.equal(evaluation.valid, true);
          assert.ok(
            evaluation.wordCount >= voice.LETTER_TARGET_WORDS.min &&
              evaluation.wordCount <= voice.LETTER_TARGET_WORDS.max,
            `${archetype}/${fearType}/${selectedFuture}/${becomingStage}: ${evaluation.wordCount} words`,
          );

          assert.ok(!letter.identity.includes("You are a "));
          assert.ok(!letter.identity.includes("This is the "));
          assert.ok(letter.identity.includes(quoteExcerpt("Build a studio where the work is mine")));
          assert.equal(letter.signature, "Your Echo");

          min = Math.min(min, evaluation.wordCount);
          max = Math.max(max, evaluation.wordCount);
          combos += 1;
        }
      }
    }
  }

  assert.equal(combos, 630);
  assert.ok(min >= 400, `shortest letter was ${min} words`);
  assert.ok(max <= 700, `longest letter was ${max} words`);
});

test("letter edge cases: empty dream and long dream", () => {
  const base = {
    fear: "Settling",
    archetype: "explorer" as const,
    becomingStage: "exploration" as const,
    selectedFuture: "brave" as const,
    path: "Explorer",
    habit: "Learning",
  };

  const empty = normalizeLetterContext({ ...base, dream: "" });
  const emptyLetter = generateLetter(empty);
  assert.ok(emptyLetter.identity.includes(letters.LETTER_DREAM_FALLBACK));
  assert.equal(evaluateLetter(emptyLetter, empty).valid, true);

  const longDream =
    "I want to build a small studio by the water where I can make things with my hands every day and teach one person at a time how to do the same work without fear";
  const long = normalizeLetterContext({ ...base, dream: longDream });
  const longLetter = generateLetter(long);
  assert.ok(longLetter.identity.includes(quoteExcerpt(longDream, 24)));
  assert.ok(quoteExcerpt(longDream, 24).endsWith("…”"));
  assert.equal(evaluateLetter(longLetter, long).valid, true);
});

test("fear classification falls back to the named fear", () => {
  assert.equal(classifyFear("I am afraid of failing"), "failure");
  assert.equal(classifyFear("never starting at all"), "uncertainty");
  assert.ok(getFearBlock("Being ordinary").startsWith(letters.LETTER_FEAR.mediocrity));
});

test("evaluator rejects a corrupted letter", () => {
  const context = normalizeLetterContext({
    dream: "Build a studio",
    fear: "Being ordinary",
    fearType: "mediocrity",
    archetype: "creator",
    becomingStage: "commitment",
    selectedFuture: "brave",
    path: "Creator",
    habit: "Building",
  });
  const letter = generateLetter(context);

  assert.equal(evaluateLetter(letter, context).valid, true);
  assert.equal(evaluateLetter({ ...letter, truth: "" }, context).valid, false);
  assert.equal(evaluateLetter({ ...letter, signature: "A friend" }, context).valid, false);

  const wrongArchetype = evaluateLetter(letter, { ...context, archetype: "caregiver" });
  assert.equal(wrongArchetype.valid, false);
  assert.ok(wrongArchetype.issues.some((issue) => issue.includes("archetype")));

  const prediction = evaluateLetter(
    { ...letter, closing: `${letter.closing}\n\nYou will succeed.` },
    context,
  );
  assert.equal(prediction.valid, false);
});

test("echo: nine turns, canonical order, unique ids, dream quoted", () => {
  for (const archetype of archetypes) {
    for (const fearType of fears) {
      for (const future of futures) {
        for (const becomingStage of stages) {
          const nodes = buildEchoDialogue({
            archetype,
            fearType,
            becomingStage,
            selectedFuture: future,
            dream: "Build a studio where the work is mine",
          });

          assert.equal(nodes.length, voice.ECHO_TURN_COUNT);
          assert.deepEqual(
            nodes.map((node) => node.stage),
            [...voice.ECHO_STAGE_ORDER],
          );
          assert.equal(new Set(nodes.map((node) => node.id)).size, nodes.length);
          assert.equal(nodes[1].text, echo.ECHO_DREAM_TEMPLATE.replace("{dream}", quoteExcerpt("Build a studio where the work is mine")));
          assert.equal(nodes[6].text, echo.ECHO_TRUTH);

          for (const node of nodes) {
            assert.ok(node.text.trim().length > 0);
          }
        }
      }
    }
  }

  const fallback = buildEchoDialogue({
    archetype: null,
    fearType: null,
    becomingStage: null,
    selectedFuture: null,
    dream: "",
  });
  assert.equal(fallback[1].text, echo.ECHO_DREAM_FALLBACK);
  assert.equal(fallback.length, 9);
});

test("echo ids do not depend on process history", () => {
  const input = {
    archetype: "dreamer" as const,
    fearType: "failure" as const,
    becomingStage: "awakening" as const,
    selectedFuture: "familiar" as const,
    dream: "Write the book",
  };
  const first = buildEchoDialogue(input).map((node) => node.id);
  buildEchoDialogue({ ...input, dream: "Something else" });
  const second = buildEchoDialogue(input).map((node) => node.id);
  assert.deepEqual(first, second);
});

test("voice: no banned words or scheduling patterns in authored strings", () => {
  const strings = walkStrings(NARRATIVE_CONTENT, "", new Set(["rules"]));

  for (const [path, value] of strings) {
    for (const word of voice.BANNED_WORDS) {
      assert.ok(
        !new RegExp(`\\b${word}\\b`, "i").test(value),
        `${path} uses banned word "${word}": ${value}`,
      );
    }
    for (const pattern of voice.BANNED_PATTERNS) {
      assert.ok(!pattern.test(value), `${path} matches ${pattern}: ${value}`);
    }
    for (const pattern of voice.FORBIDDEN_PREDICTION_PATTERNS) {
      const isRuleSurface = path.startsWith("copy.promise");
      if (isRuleSurface) continue;
      assert.ok(!pattern.test(value), `${path} makes a prediction (${pattern}): ${value}`);
    }
  }
});

test("voice: headings stay short", () => {
  const headings: Array<[string, string]> = [
    ["observatory", copy.COPY.observatory.headline],
    ["constellation", copy.COPY.constellation.headline],
    ["constellation forming", copy.COPY.reflection.constellationForming.headline],
    ["promise", copy.COPY.promise.question],
    ["error", copy.COPY.errors.title],
  ];

  for (const [name, heading] of headings) {
    assert.ok(
      heading.split(/\s+/).filter(Boolean).length <= voice.HEADING_MAX_WORDS,
      `${name} heading is too long: ${heading}`,
    );
  }
});

test("timing: judge cut is encoded once", () => {
  assert.equal(timing.OPENING_CONTINUE_MS, 4200);
  assert.equal(timing.ECHO_TURN_MS, 6000);
  assert.equal(
    Object.values(timing.WAITING_DURATIONS).reduce((total, ms) => total + ms, 0),
    41000,
  );
  assert.equal(
    Object.values(timing.FRACTURE_DURATIONS).reduce((total, ms) => total + ms, 0),
    20000,
  );
  assert.deepEqual([...timing.WAITING_PHASE_ORDER], [
    "arrival",
    "unchosen",
    "silence",
    "forgotten",
    "darkest",
    "light",
  ]);
});

test("letter content covers every profile dimension", () => {
  assert.equal(Object.keys(letters.LETTER_ARCHETYPE).length, archetypes.length);
  assert.equal(Object.keys(letters.LETTER_FEAR).length, fears.length);
  assert.equal(Object.keys(letters.LETTER_TURNING_POINT).length, futures.length);
  assert.equal(Object.keys(letters.LETTER_RECOGNITION).length, stages.length);
  assert.equal(Object.keys(letters.LETTER_GRATITUDE).length, futures.length);
  assert.equal(Object.keys(letters.LETTER_GRATITUDE_ARCHETYPE).length, archetypes.length);
  assert.equal(Object.keys(echo.ECHO_ARCHETYPE_RECOGNITION).length, archetypes.length);
  assert.equal(Object.keys(echo.ECHO_FEAR_RECOGNITION).length, fears.length);
  assert.equal(Object.keys(echo.ECHO_INVITATION).length, futures.length);
});

test("demo snapshot matches the canonical content", () => {
  const snapshotPath = resolve(process.cwd(), "../demo/data/canonical-content.json");
  const snapshot = JSON.parse(readFileSync(snapshotPath, "utf8"));
  assert.deepEqual(
    snapshot,
    JSON.parse(JSON.stringify(NARRATIVE_CONTENT)),
    "demo/data/canonical-content.json is stale. Run `npm run content:export`.",
  );
});
