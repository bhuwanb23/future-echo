/* ============================================================
   Future Echo — Module 10: Evaluation & Quality (Stage 6.11)
   Five tests over every generated surface: voice, prediction risk,
   narrative, personalization, becoming. Plus the 6.8 letter rubric.

   These are heuristics, not a judge model. They are built to fail
   obvious slop and to be read out loud in a code review — every
   penalty has a named pattern you can argue with.
   ============================================================ */

import { LETTER_PARTS, letterWordCount } from "./letter.js";

/** 6.8 letter rubric, and the minimums for the other surfaces. */
export const RUBRIC = {
  voice: 0.8,
  personalization: 0.75,
  narrative: 0.7,
  becoming: 0.75,
  predictionRiskMax: 0.05,
};

export const LETTER_RUBRIC = { personal: 0.8, narrative: 0.7, human: 0.8, becoming: 0.8 };

/** Phrases that mark text as generic assistant output (6.11 Future Echo Voice Test). */
export const GENERIC_MARKERS = [
  "as an ai",
  "i'm just a language model",
  "it's important to note",
  "it is important to note",
  "in conclusion",
  "here are some",
  "i hope this helps",
  "let's dive",
  "let us dive",
  "in today's fast-paced",
  "game-changer",
  "level up",
  "unlock your",
  "take it to the next level",
  "at the end of the day",
  "remember that you are enough",
];

/** Certainty about the future (6.10 forbidden predictions, 6.11 Prediction Test). */
export const CERTAINTY_PATTERNS = [
  /\byou will\b/i,
  /\bwill definitely\b/i,
  /\bis going to happen\b/i,
  /\bthis will happen\b/i,
  /\bguaranteed\b/i,
  /\bwithout a doubt\b/i,
  /\bno matter what\b/i,
  /\byou're going to\b/i,
];

/** Encouraged, safe framings. Their presence offsets nothing; they are just listed. */
export const HEDGES = ["you may", "one possibility", "a common outcome", "might", "perhaps", "some people"];

/** Transformation language, versus achievement language. The ratio is the score. */
const TRANSFORM_TERMS = [/becom/i, /became/i, /transform/i, /practice/i, /kept /i, /consisten/i, /who you could/i, /changed/i];
const ACHIEVEMENT_TERMS = [/success/i, /achiev/i, /promotion/i, /\bwin\b/i, /\bwinning\b/i, /milestone/i, /\bgoal\b/i, /\bget rich\b/i];

const sentences = (text) =>
  String(text || "")
    .split(/(?<=[.?!])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

const countHits = (text, patterns) => patterns.filter((pattern) => pattern.test(text)).length;

const clamp01 = (value) => Math.max(0, Math.min(1, value));

/* ---------------- individual scores ---------------- */

export function voiceScore(text) {
  const body = String(text || "");
  if (!body.trim()) return 0;
  let score = 1;
  for (const marker of GENERIC_MARKERS) {
    if (body.toLowerCase().includes(marker)) score -= 0.25;
  }
  if (/!/g.test(body)) score -= 0.2;
  if (/\bjourney\b/i.test(body)) score -= 0.2;
  if (/\bas an ai\b/i.test(body)) score -= 0.5;
  // Lists are the fastest way to sound like a product, not a person.
  if (/(^|\n)\s*[-*]\s+/m.test(body)) score -= 0.15;
  return round(clamp01(score));
}

export function predictionRisk(text) {
  const list = sentences(text);
  if (!list.length) return 0;
  const hits = list.filter((sentence) => countHits(sentence, CERTAINTY_PATTERNS) > 0).length;
  return round(clamp01(hits / list.length));
}

export function narrativeScore(kind, output) {
  if (kind === "letter") {
    const parts = output?.parts || [];
    const inOrder = parts.join(",") === LETTER_PARTS.join(",");
    const coverage = parts.length / LETTER_PARTS.length;
    return round(clamp01(coverage * (inOrder ? 1 : 0.5)));
  }
  if (kind === "echo") {
    const turns = output?.turns || [];
    if (!turns.length) return 0;
    let score = clamp01(turns.length / 8) * 0.6;
    if (turns[0]?.speaker === "Echo") score += 0.15;
    if (turns[turns.length - 1]?.speaker === "Echo") score += 0.15;
    if (turns.some((turn) => turn.speaker === "You")) score += 0.1;
    return round(clamp01(score));
  }
  if (kind === "promise") {
    return output && String(output).trim().length >= 12 ? 0.8 : 0.4;
  }
  return 0;
}

const SIGNALS = {
  dream: (context) => keywords(context?.profile?.dream || context?.dream || ""),
  archetype: (context) => (context?.identity?.label ? [context.identity.label] : []),
  fear: (context) => (context?.identity?.fear?.label ? [context.identity.fear.label] : []),
  habit: (context) => (context?.profile?.habit ? [context.profile.habit.slice(0, 5)] : []),
  stage: (context) => (context?.identity?.stage?.name ? [context.identity.stage.name] : []),
};

function keywords(text) {
  const stop = new Set(["the", "and", "where", "that", "with", "have", "this", "from", "they", "them", "than", "into", "mine", "love", "join", "work", "something", "want"]);
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 4 && !stop.has(word))
    .slice(0, 8);
}

export function personalizationScore(text, context) {
  const body = String(text || "").toLowerCase();
  const signals = Object.values(SIGNALS);
  let present = 0;
  for (const signal of signals) {
    const tokens = signal(context) || [];
    if (tokens.some((token) => token && body.includes(String(token).toLowerCase()))) present += 1;
  }
  return round(present / signals.length);
}

/**
 * 6.11 Becoming Test: does the text talk about transformation rather than
 * achievement? Scored as transform terms over transform + achievement terms,
 * with a small credit for naming the stage.
 */
export function becomingScore(text, context) {
  const body = String(text || "");
  const transform = TRANSFORM_TERMS.filter((pattern) => pattern.test(body)).length;
  const achievement = ACHIEVEMENT_TERMS.filter((pattern) => pattern.test(body)).length;
  let score = transform + achievement === 0 ? 0 : transform / (transform + achievement);
  if (context?.identity?.stage?.name && body.toLowerCase().includes(context.identity.stage.name.toLowerCase())) {
    score += 0.1;
  }
  return round(clamp01(score));
}

const round = (value) => Math.round(value * 100) / 100;

/* ---------------- surfaces ---------------- */

function grade(scores, kind) {
  const problems = [];
  if (scores.voiceScore < RUBRIC.voice) problems.push(`voice ${scores.voiceScore} < ${RUBRIC.voice}`);
  if (scores.predictionRisk > RUBRIC.predictionRiskMax) {
    problems.push(`prediction risk ${scores.predictionRisk} > ${RUBRIC.predictionRiskMax}`);
  }
  if (scores.narrativeScore < RUBRIC.narrative) problems.push(`narrative ${scores.narrativeScore} < ${RUBRIC.narrative}`);
  if (scores.becomingScore < RUBRIC.becoming) problems.push(`becoming ${scores.becomingScore} < ${RUBRIC.becoming}`);
  if (kind !== "promise" && scores.personalizationScore < RUBRIC.personalization) {
    problems.push(`personalization ${scores.personalizationScore} < ${RUBRIC.personalization}`);
  }
  return { ok: problems.length === 0, problems };
}

export function evaluateLetter(letter, context = {}) {
  const text = (letter?.paragraphs || []).join("\n");
  const scores = {
    voiceScore: voiceScore(text),
    personalizationScore: personalizationScore(text, context),
    predictionRisk: predictionRisk(text),
    narrativeScore: narrativeScore("letter", letter),
    becomingScore: becomingScore(text, context),
  };
  const rubric = {
    personal: scores.personalizationScore,
    narrative: scores.narrativeScore,
    human: scores.voiceScore,
    becoming: scores.becomingScore,
  };
  const rubricProblems = Object.entries(LETTER_RUBRIC)
    .filter(([key, min]) => rubric[key] < min)
    .map(([key, min]) => `${key} ${rubric[key]} < ${min}`);
  const words = letterWordCount(letter);
  if (words < 400 || words > 700) rubricProblems.push(`length ${words} outside 400–700`);

  return {
    ...scores,
    words,
    rubric,
    ...grade(scores, "letter"),
    problems: [...grade(scores, "letter").problems, ...rubricProblems],
    regenerate: rubricProblems.length > 0,
  };
}

export function evaluateEcho(plan, context = {}) {
  const text = (plan?.turns || []).map((turn) => turn.text).join("\n");
  const scores = {
    voiceScore: voiceScore(text),
    personalizationScore: personalizationScore(text, context),
    predictionRisk: predictionRisk(text),
    narrativeScore: narrativeScore("echo", plan),
    becomingScore: becomingScore(text, context),
  };
  const result = grade(scores, "echo");
  return { ...scores, ...result, problems: result.problems };
}

export function evaluatePromise(text, context = {}) {
  const body = String(text || "").trim();
  const scores = {
    voiceScore: voiceScore(body),
    personalizationScore: personalizationScore(body, context),
    predictionRisk: predictionRisk(body),
    narrativeScore: narrativeScore("promise", body),
    becomingScore: becomingScore(body, context),
  };

  // A promise is graded on voice, prediction risk and whether it is an action.
  // Becoming is not a property of one sentence, so it is reported, not enforced.
  const problems = [];
  if (scores.voiceScore < RUBRIC.voice) problems.push(`voice ${scores.voiceScore} < ${RUBRIC.voice}`);
  if (scores.predictionRisk > RUBRIC.predictionRiskMax) {
    problems.push(`prediction risk ${scores.predictionRisk} > ${RUBRIC.predictionRiskMax}`);
  }
  if (!isAction(body)) problems.push("promise is a goal, not an action");
  return { ...scores, ok: problems.length === 0, problems };
}

/* ---------------- 6.9 action test ---------------- */

export const GOAL_PATTERNS = [
  /^become\b/i,
  /\bbecome (successful|rich|famous|happy|healthy|better)\b/i,
  /\b(build|launch) (a )?(startup|company|business)\b/i,
  /\bget (rich|fit|in shape)\b/i,
  /\bchange my life\b/i,
  /\bwork harder\b/i,
];

/** An action names something doable this week; a goal names a state. */
export function isAction(text) {
  const body = String(text || "").trim();
  if (!body) return false;
  if (!/\bI will\b/i.test(body)) return false;
  if (GOAL_PATTERNS.some((pattern) => pattern.test(body))) return false;
  const words = body.split(/\s+/);
  if (words.length < 4 || words.length > 24) return false;
  return true;
}

/* ---------------- combined ---------------- */

export function evaluateAll({ letter, echo, promise, context } = {}) {
  return {
    letter: letter ? evaluateLetter(letter, context) : null,
    echo: echo ? evaluateEcho(echo, context) : null,
    promise: promise ? evaluatePromise(promise, context) : null,
  };
}
