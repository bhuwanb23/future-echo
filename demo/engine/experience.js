/* ============================================================
   Future Echo — Module 1: Experience Engine (Stage 2.1 / 2.3 / 2.6)
   Scene order, state machine, guards, emotional pacing, duration budget.

   The flow is linear by design (Stage 2.1): no branching before Future
   Selection, one uninterrupted narrative.
   ============================================================ */

import { isReflectionComplete } from "./profile.js";

export const STATE_ORDER = [
  "ONBOARDING",
  "REFLECTION",
  "ANALYSIS",
  "FUTURE_SELECTION",
  "FUTURE_EXPERIENCE",
  "ECHO",
  "LETTER",
  "PROMISE",
  "CAPSULE",
  "COMPLETE",
];

export const SCREEN_ORDER = [
  "S00", "S01",            // onboarding
  "S02", "S03", "S04", "S05", "S04A", // reflection (5 inputs)
  "S06",                   // analysis / constellation
  "S07", "S08",            // fracture + future selection
  "S09",                   // waiting room
  "S10",                   // echo
  "S11",                   // letter
  "S12",                   // promise
  "S13",                   // capsule
  "S14",                   // ending
];

/**
 * Emotional timeline (Stage 2.3) and duration budget (Stage 2.1).
 *
 * `documentedBudget` is the 9-row table from 2.1: 780s = 13:00.
 * The document claims "~8 minutes"; that arithmetic does not hold, so the
 * engine exposes both the honest total and an explicit judge cut (see
 * 2.11-stage-2-contradictions-resolved.md).
 */
export const CHAPTERS = [
  { id: "intro", title: "Intro", state: "ONBOARDING", emotion: "Curiosity", budget: 45, screens: ["S00"] },
  { id: "observatory", title: "Observatory", state: "ONBOARDING", emotion: "Wonder", budget: 60, screens: ["S01"] },
  { id: "reflection", title: "Reflection", state: "REFLECTION", emotion: "Recognition", budget: 90, screens: ["S02", "S03", "S04", "S05", "S04A"] },
  { id: "weight", title: "The Weight You Carry", state: "ANALYSIS", emotion: "Vulnerability", budget: 45, screens: ["S06"] },
  { id: "fracture", title: "The Fracture", state: "FUTURE_SELECTION", emotion: "Awe", budget: 90, screens: ["S07", "S08"] },
  { id: "waiting", title: "Lost Futures", state: "FUTURE_EXPERIENCE", emotion: "Reflection", budget: 90, screens: ["S09"] },
  { id: "echo", title: "The Echo", state: "ECHO", emotion: "Connection", budget: 180, screens: ["S10"] },
  { id: "letter", title: "The Letter", state: "LETTER", emotion: "Meaning", budget: 120, screens: ["S11"] },
  { id: "promise", title: "The Promise", state: "PROMISE", emotion: "Agency", budget: 60, screens: ["S12", "S13"] },
  { id: "ending", title: "Ending", state: "COMPLETE", emotion: "Hope", budget: 35, screens: ["S14"] },
];

/** Ending is in the flow (2.1) but has no row in the budget table. */
export const ENDING_BUDGET = 35;

/** Explicit trim plan to reach the 8-minute judging target. */
export const JUDGE_CUT = {
  intro: 20,
  observatory: 30,
  reflection: 65,
  weight: 25,
  fracture: 50,
  waiting: 45,
  echo: 120,
  letter: 70,
  promise: 30,
  ending: 25,
};

export class TransitionError extends Error {
  constructor(code, message, context = {}) {
    super(message);
    this.name = "TransitionError";
    this.code = code;
    this.context = context;
  }
}

const pass = () => ({ ok: true });
const fail = (code, message) => ({ ok: false, code, message });

export const GUARDS = {
  ONBOARDING: pass,
  REFLECTION: pass,
  ANALYSIS: (profile) =>
    isReflectionComplete(profile) ? pass() : fail("reflection_incomplete", "All five inputs are required before analysis."),
  FUTURE_SELECTION: (profile) =>
    profile.archetype ? pass() : fail("identity_missing", "Identity must be derived before a future can be shown."),
  FUTURE_EXPERIENCE: (profile) =>
    profile.futureSelection ? pass() : fail("future_not_selected", "Choose a future first."),
  ECHO: (profile) =>
    profile.futureSelection ? pass() : fail("future_not_selected", "The Echo only appears after a future is chosen."),
  LETTER: (profile) =>
    profile.echoDialogue && profile.echoDialogue.length
      ? pass()
      : fail("echo_missing", "The letter is written after the conversation, never before."),
  PROMISE: (profile) => (profile.letter ? pass() : fail("letter_missing", "No letter, no promise.")),
  CAPSULE: (profile) =>
    String(profile.promise || "").trim().length >= 8
      ? pass()
      : fail("promise_missing", "Seal a promise before the capsule."),
  COMPLETE: (profile) =>
    profile.capsuleDate ? pass() : fail("capsule_missing", "The capsule must be sealed before the ending."),
};

export function createMachine() {
  return { state: "ONBOARDING", history: ["ONBOARDING"], startedAt: null };
}

export function checkEnter(state, profile) {
  const guard = GUARDS[state];
  if (!guard) throw new TransitionError("unknown_state", "Unknown state: " + state, { state });
  return guard(profile);
}

export function advance(machine, profile) {
  const index = STATE_ORDER.indexOf(machine.state);
  if (index === -1) throw new TransitionError("unknown_state", "Unknown state: " + machine.state, { state: machine.state });
  if (index === STATE_ORDER.length - 1) {
    throw new TransitionError("already_complete", "The journey is already complete.", { state: machine.state });
  }

  const next = STATE_ORDER[index + 1];
  const check = checkEnter(next, profile);
  if (!check.ok) {
    throw new TransitionError(check.code, check.message, { from: machine.state, to: next });
  }

  return { state: next, history: [...machine.history, next], startedAt: machine.startedAt };
}

/** Resume support: the furthest state the saved profile can legally occupy. */
export function deriveState(profile) {
  if (profile.capsuleDate) return "COMPLETE";
  if (String(profile.promise || "").trim()) return "CAPSULE";
  if (profile.letter) return "PROMISE";
  if (profile.echoDialogue && profile.echoDialogue.length) return "LETTER";
  if (profile.futureSelection) return "ECHO";
  if (profile.archetype) return "FUTURE_SELECTION";
  if (isReflectionComplete(profile)) return "ANALYSIS";
  return "REFLECTION";
}

export function chapterForScreen(screenId) {
  return CHAPTERS.find((chapter) => chapter.screens.includes(screenId)) || null;
}

export function chapterForState(state) {
  return CHAPTERS.find((chapter) => chapter.state === state) || null;
}

export function documentedBudget() {
  return CHAPTERS.filter((chapter) => chapter.id !== "ending").reduce((sum, chapter) => sum + chapter.budget, 0);
}

export function fullBudget() {
  return CHAPTERS.reduce((sum, chapter) => sum + chapter.budget, 0);
}

export function judgeCutBudget() {
  return Object.values(JUDGE_CUT).reduce((sum, value) => sum + value, 0);
}

/** Stage 2.3 rule: no consecutive chapters share an emotional objective. */
export function auditEmotions() {
  const problems = [];
  for (let i = 1; i < CHAPTERS.length; i += 1) {
    if (CHAPTERS[i].emotion === CHAPTERS[i - 1].emotion) {
      problems.push("consecutive chapters share emotion: " + CHAPTERS[i].title);
    }
  }
  return problems;
}

/** Flow integrity: every screen appears once, in order, and is mapped. */
export function auditFlow() {
  const problems = [];
  const mapped = CHAPTERS.flatMap((chapter) => chapter.screens);

  for (const screen of SCREEN_ORDER) {
    if (!mapped.includes(screen)) problems.push("unmapped screen: " + screen);
  }
  const seen = new Set();
  for (const screen of mapped) {
    if (seen.has(screen)) problems.push("duplicate screen: " + screen);
    seen.add(screen);
  }
  for (const chapter of CHAPTERS) {
    if (!STATE_ORDER.includes(chapter.state)) problems.push("chapter with unknown state: " + chapter.id);
    if (!chapter.screens.length) problems.push("chapter with no screens: " + chapter.id);
  }
  return problems;
}

export function progressFor(screenId) {
  const index = SCREEN_ORDER.indexOf(screenId);
  const total = SCREEN_ORDER.length - 1;
  if (index === -1) return 0;
  return Math.round((index / total) * 100);
}
