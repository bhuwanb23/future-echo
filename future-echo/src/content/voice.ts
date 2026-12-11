/**
 * Stage 1 voice contract.
 *
 * Single source for the rules every authored line must satisfy. The narrative
 * test suite walks every string exported from `src/content` and fails when one
 * of these rules is broken.
 */

export const HEADING_MAX_WORDS = 12;

export const LETTER_MIN_WORDS = 300;
export const LETTER_MAX_WORDS = 900;
export const LETTER_TARGET_WORDS = { min: 400, max: 700 } as const;

/** The eight blocks of the letter, in order (Stage 1.3). */
export const LETTER_PARTS = [
  "recognition",
  "identity",
  "fear",
  "truth",
  "turningPoint",
  "becoming",
  "gratitude",
  "closing",
] as const;

export type LetterPart = (typeof LETTER_PARTS)[number];

/** The Echo speaks in nine turns: memory, recognition, perspective, truth, invitation. */
export const ECHO_TURN_COUNT = 9;

export const ECHO_STAGE_ORDER = [
  "memory",
  "memory",
  "recognition",
  "recognition",
  "perspective",
  "perspective",
  "truth",
  "invitation",
  "invitation",
] as const;

/**
 * Words the voice never uses. "Journey" is the clearest tell of generic
 * personal-development copy, and the Character Bible's preferred list is
 * superseded on that point by 0.7 §5.
 */
export const BANNED_WORDS = [
  "journey",
  "hustle",
  "grind",
  "optimize",
  "optimization",
  "synergy",
  "leverage",
  "kpi",
  "growth-hack",
] as const;

/** Structural bans that a plain word list cannot catch. */
export const BANNED_PATTERNS: readonly RegExp[] = [
  /as an ai\b/i,
  /i am an ai\b/i,
  /language model/i,
  /\byou should\b/i,
  /\byou must\b/i,
  /\byou need to\b/i,
  /\bact now\b/i,
];

/**
 * The letter may describe a possibility; it may not promise an outcome.
 * Shared by the letter evaluator and the narrative tests.
 */
export const FORBIDDEN_PREDICTION_PATTERNS: readonly RegExp[] = [
  /\byou will\b/i,
  /\byou'll\b/i,
  /\bwill become\b/i,
  /\bguaranteed\b/i,
  /\bcertainly\b/i,
  /\bdefinitely\b/i,
  /\bin \d+ years\b/i,
  /\bsalary\b/i,
  /\bjob\b/i,
];
