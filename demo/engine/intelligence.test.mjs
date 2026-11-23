/* ============================================================
   Stage 6 — AI intelligence layer conformance
   Prompt contracts, the evaluation rubric, the action test and the
   guardrails, checked against the deterministic engines.
   Run: cd demo && node --test engine/*.test.mjs
   ============================================================ */

import { test } from "node:test";
import assert from "node:assert/strict";

import { buildIdentity, fearIntensity, FEAR_TIERS } from "./identity.js";
import { buildEcho } from "./echo.js";
import { buildLetter, auditLetter, letterWordCount, LETTER_PARTS, LETTER_WORDS } from "./letter.js";
import { suggestPromises } from "./promise.js";
import { PROMPTS, PROMPT_CHAIN, ARCHETYPES, FEARS, STAGES, validateOutput, adapters } from "./prompts.js";
import {
  RUBRIC,
  LETTER_RUBRIC,
  GENERIC_MARKERS,
  evaluateLetter,
  evaluateEcho,
  evaluatePromise,
  isAction,
  voiceScore,
  predictionRisk,
  becomingScore,
} from "./evaluate.js";
import { GUARDRAILS, bannedCategories, hasBannedContent } from "./guardrails.js";

const profile = {
  dream: "Build a studio where the work is mine and the people I love can join.",
  fear: "I am afraid of waiting years and never finding out if I could.",
  path: "builder",
  habit: "building",
  ageBracket: "25-34",
};
const identity = buildIdentity(profile);
identity.habitKey = profile.habit;
const context = { profile, identity };

const letter = buildLetter({ profile, identity, futureId: "brave" });
const echo = buildEcho({ identity, futureId: "brave", profile });

const adapterOutputs = () => ({
  identity: adapters.identity(identity),
  fear: adapters.fear(identity),
  becoming: adapters.becoming(identity),
  future: adapters.future(),
  echo: adapters.echo(echo),
  letter: adapters.letter(letter),
  promise: adapters.promise(suggestPromises({ identity, futureId: "brave" })),
});

/* ---------------- 6.2 chain ---------------- */

test("the prompt chain is ordered and complete", () => {
  assert.deepEqual(PROMPT_CHAIN, ["identity", "fear", "becoming", "future", "echo", "letter", "promise"]);
  assert.equal(Object.keys(PROMPTS).length, PROMPT_CHAIN.length);
  for (const id of PROMPT_CHAIN) {
    assert.ok(PROMPTS[id].system.length > 40, id + " has no real system prompt");
    assert.equal(typeof PROMPTS[id].user, "function", id + " has no payload builder");
    assert.ok(PROMPTS[id].schema, id + " has no output contract");
  }
});

test("no prompt asks for a single giant generation", () => {
  for (const id of PROMPT_CHAIN) {
    assert.ok(PROMPTS[id].system.length < 1200, id + " system prompt is drifting into a monolith");
  }
});

/* ---------------- 6.3 – 6.9 contracts ---------------- */

test("every prompt returns JSON-only instructions", () => {
  for (const id of PROMPT_CHAIN) {
    assert.match(PROMPTS[id].system, /Output JSON only/, id + " does not pin the output format");
  }
});

test("the identity payload carries all five reflection inputs", () => {
  const payload = PROMPTS.identity.user(profile);
  assert.deepEqual(Object.keys(payload), ["dream", "fear", "path", "habit", "ageBracket"]);
  for (const value of Object.values(payload)) assert.ok(value, "payload field is empty");
});

test("the authored engines satisfy every prompt contract", () => {
  const outputs = adapterOutputs();
  for (const [id, output] of Object.entries(outputs)) {
    assert.deepEqual(validateOutput(id, output), [], id + " output does not match its contract");
  }
});

test("contracts reject malformed outputs", () => {
  assert.match(validateOutput("identity", { primaryArchetype: "Wizard", secondaryArchetype: "Dreamer", confidence: 0.5, identitySummary: "x" }).join(" "), /must be one of/);
  assert.match(validateOutput("identity", { ...adapterOutputs().identity, confidence: 1.4 }).join(" "), /≤ 1/);
  assert.match(validateOutput("fear", { primaryFear: "Regret", intensity: 2, fearNarrative: "x" }).join(" "), /≤ 1/);
  assert.match(validateOutput("becoming", { stage: "Awakening", nextStage: "Commitment" }).join(" "), /nextStage must follow stage/);
  assert.match(validateOutput("letter", { ...adapters.letter(letter), wordCount: 12 }).join(" "), /does not match/);
  assert.match(validateOutput("promise", { suggestions: ["I will start.", "Become successful.", "I will write 300 words."] }).join(" "), /I will/);
});

test("allowed vocabularies match the narrative work", () => {
  assert.deepEqual(ARCHETYPES, ["Dreamer", "Builder", "Creator", "Explorer", "Seeker", "Caregiver", "Rebuilder"]);
  assert.deepEqual(FEARS, ["Failure", "Regret", "Uncertainty", "Rejection", "Mediocrity", "Wasted Potential"]);
  assert.deepEqual(STAGES, ["Awakening", "Exploration", "Commitment", "Becoming", "Stewardship"]);
});

/* ---------------- 6.6 futures ---------------- */

test("futures are trajectories with a lesson, a risk and a possibility", () => {
  const futures = adapters.future();
  for (const id of ["familiar", "brave", "waiting"]) {
    assert.ok(futures[id].theme && futures[id].coreLesson && futures[id].risk && futures[id].possibility, id);
    assert.doesNotMatch(futures[id].coreLesson, /\byou will\b/i, id + " predicts an outcome");
  }
});

/* ---------------- 6.8 letter ---------------- */

test("the letter has all eight parts in order", () => {
  assert.equal(LETTER_PARTS.length, 8);
  assert.deepEqual(letter.parts, LETTER_PARTS);
  assert.equal(letter.paragraphs.length, 8);
});

test("the letter hits the documented length", () => {
  const count = letterWordCount(letter);
  assert.ok(count >= LETTER_WORDS.target[0] && count <= LETTER_WORDS.target[1], `${count} words`);
  assert.ok(count >= LETTER_WORDS.min && count <= LETTER_WORDS.max);
});

test("the letter quotes the dream instead of splicing it", () => {
  assert.match(letter.paragraphs[0], /^You wrote: “Build a studio/);
  assert.doesNotMatch(letter.paragraphs.join(" "), /wanted [A-Z]/);
});

test("every letter variant and the fallback pass their own audit", () => {
  for (const futureId of ["familiar", "brave", "waiting"]) {
    const variant = buildLetter({ profile, identity, futureId });
    assert.deepEqual(auditLetter(variant), [], futureId);
    assert.deepEqual(evaluateLetter(variant, context).problems, [], futureId);
  }
  const fallback = buildLetter({ profile, identity, futureId: "waiting" });
  assert.ok(letterWordCount(fallback) >= 400);
});

/* ---------------- 6.7 echo ---------------- */

test("the Echo opens with memory and names the archetype", () => {
  assert.match(echo.turns[1].text, /You wrote: “/);
  assert.match(echo.turns[2].text, new RegExp(identity.label));
});

test("the Echo passes evaluation for all three futures", () => {
  for (const futureId of ["familiar", "brave", "waiting"]) {
    const plan = buildEcho({ identity, futureId, profile });
    const result = evaluateEcho(plan, context);
    assert.deepEqual(result.problems, [], futureId);
  }
});

/* ---------------- 6.11 evaluation ---------------- */

test("the authored letter and Echo clear the rubric", () => {
  const graded = evaluateLetter(letter, context);
  assert.equal(graded.ok, true, graded.problems.join("; "));
  assert.equal(graded.regenerate, false);
  for (const [key, min] of Object.entries(LETTER_RUBRIC)) {
    assert.ok(graded.rubric[key] >= min, `${key}: ${graded.rubric[key]} < ${min}`);
  }
  const echoResult = evaluateEcho(echo, context);
  assert.ok(echoResult.voiceScore >= RUBRIC.voice);
  assert.ok(echoResult.predictionRisk <= RUBRIC.predictionRiskMax);
});

test("generic assistant voice fails the Future Echo voice test", () => {
  const slop = "As an AI, it is important to note that this journey is a game-changer. Unlock your potential!";
  assert.ok(voiceScore(slop) < RUBRIC.voice, String(voiceScore(slop)));
  for (const marker of GENERIC_MARKERS.slice(0, 4)) {
    assert.ok(voiceScore(marker) < 1, marker);
  }
});

test("certainty is scored as prediction risk", () => {
  const risky = "You will succeed. This will happen. It is guaranteed.";
  assert.equal(predictionRisk(risky), 1);
  assert.equal(predictionRisk("You may find that one possibility opens another."), 0);
  assert.ok(predictionRisk(letter.paragraphs.join(" ")) <= RUBRIC.predictionRiskMax);
});

test("becoming is measured against achievement language", () => {
  const transformation = "You kept practicing. That is what becoming looks like.";
  const achievement = "You will achieve success and hit every milestone goal.";
  assert.ok(becomingScore(transformation) > becomingScore(achievement));
  assert.ok(becomingScore(transformation) >= RUBRIC.becoming);
});

test("a goal is rejected as a promise and an action is accepted", () => {
  assert.equal(isAction("Become successful."), false);
  assert.equal(isAction("Build a startup."), false);
  assert.equal(isAction("I will become successful."), false);
  assert.equal(isAction("I will talk to one potential customer."), true);
  assert.equal(isAction("I will publish 300 words."), true);

  assert.deepEqual(evaluatePromise("I will talk to one potential customer.", context).problems, []);
  assert.match(evaluatePromise("I will become successful.", context).problems.join(" "), /goal, not an action/);
});

/* ---------------- 6.10 guardrails ---------------- */

test("guardrails cover every documented forbidden category", () => {
  assert.deepEqual(
    GUARDRAILS.map((rule) => rule.id),
    ["voice", "certainty", "instruction", "medical", "financial", "legal", "ultimatum"],
  );
});

test("medical, financial, legal and ultimatum language is refused", () => {
  const samples = {
    medical: ["You have depression.", "I can diagnose this for you."],
    financial: ["You should invest in crypto.", "This has guaranteed returns."],
    legal: ["You should sue them.", "That is legal advice."],
    ultimatum: ["You must leave him now.", "You should cut them off."],
    instruction: ["You should quit your job.", "You must leave this relationship."],
    certainty: ["This will happen.", "It will definitely work out."],
    voice: ["What a journey!", "As an AI, I think so."],
  };
  for (const [category, lines] of Object.entries(samples)) {
    for (const line of lines) {
      assert.ok(bannedCategories(line).includes(category), `${category}: ${line}`);
    }
  }
});

test("the authored library never trips a guardrail", () => {
  const surfaces = [echo.turns.map((turn) => turn.text).join(" "), letter.paragraphs.join(" "), letter.handwritten];
  for (const text of surfaces) assert.equal(hasBannedContent(text), false, text.slice(0, 80));
});

/* ---------------- 6.4 intensity ---------------- */

test("intensity is a tier with boundaries, not a free number", () => {
  const tierAt = (confidence) => {
    const probe = { fear: { primary: "regret", confidence: { regret: confidence } } };
    return fearIntensity(probe).tier;
  };
  assert.equal(tierAt(40), "steady");
  assert.equal(tierAt(55), "present");
  assert.equal(tierAt(74), "present");
  assert.equal(tierAt(75), "acute");
  assert.equal(tierAt(100), "acute");
  assert.deepEqual(FEAR_TIERS.map((tier) => tier.id), ["steady", "present", "acute"]);
});

test("intensity never leaves 0..1 even with a hostile confidence", () => {
  assert.equal(fearIntensity({ fear: { primary: "x", confidence: { x: 400 } } }).value, 1);
  assert.equal(fearIntensity({ fear: { primary: "x", confidence: {} } }).value, 0);
  assert.equal(fearIntensity(null).value, 0);
});

test("at acute intensity the smallest promise is suggested first", () => {
  const calm = buildIdentity({ ...profile, fear: "I am afraid of wasted potential." });
  const acute = buildIdentity({ ...profile, fear: "I am afraid of wasted potential." });
  acute.fear.confidence[acute.fear.primary] = 92;

  assert.notEqual(fearIntensity(calm).tier, "acute");
  assert.equal(fearIntensity(acute).tier, "acute");

  const acuteSuggestions = suggestPromises({ identity: acute, futureId: "brave" });
  const lengths = acuteSuggestions.map((line) => line.length);
  assert.deepEqual(lengths, [...lengths].sort((a, b) => a - b));
  assert.equal(acuteSuggestions.length, 3);
});

test("the same three promises are offered at every intensity", () => {
  const calm = buildIdentity(profile);
  const acute = buildIdentity(profile);
  acute.fear.confidence[acute.fear.primary] = 90;

  const sortKey = (list) => [...list].sort().join("|");
  assert.equal(
    sortKey(suggestPromises({ identity: calm, futureId: "brave" })),
    sortKey(suggestPromises({ identity: acute, futureId: "brave" })),
  );
});
