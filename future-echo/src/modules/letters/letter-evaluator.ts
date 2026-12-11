import type { GeneratedLetter, LetterContext } from "@/types/letter";
import type { FearType, Archetype } from "@/types/identity";
import type { FutureType } from "@/types/experience";
import {
  FORBIDDEN_PREDICTION_PATTERNS,
  LETTER_MAX_WORDS,
  LETTER_MIN_WORDS,
  LETTER_PARTS,
} from "@/content/voice";
import {
  LETTER_GRATITUDE,
  LETTER_GRATITUDE_ARCHETYPE,
  LETTER_HABIT,
  LETTER_HABIT_FALLBACK,
} from "@/content/letters";
import { quoteExcerpt } from "@/content";
import { getArchetypeBlock } from "./archetype-blocks";
import { getFearBlock } from "./fear-blocks";
import { getTurningPointBlock } from "./turning-point-blocks";

export interface LetterEvaluation {
  valid: boolean;
  score: number;
  issues: string[];
  wordCount: number;
}

const BLOCK_KEYS: Array<keyof GeneratedLetter> = [
  "recognition",
  "identity",
  "fear",
  "truth",
  "turningPoint",
  "becoming",
  "gratitude",
  "closing",
];

/**
 * Structural audit of a generated letter. It verifies the eight blocks, the
 * hard word limits, the voice bans, and that the assembly used the block that
 * belongs to *this* context rather than a fallback.
 */
export function evaluateLetter(letter: GeneratedLetter, context: LetterContext): LetterEvaluation {
  const issues: string[] = [];
  const fullText = Object.values(letter).join("\n\n");
  const wordCount = fullText.split(/\s+/).filter(Boolean).length;

  if (wordCount < LETTER_MIN_WORDS) issues.push("Letter is too short.");
  if (wordCount > LETTER_MAX_WORDS) issues.push("Letter is too long.");

  if (BLOCK_KEYS.length !== LETTER_PARTS.length) issues.push("Letter block list is out of sync.");

  for (const key of BLOCK_KEYS) {
    if (!letter[key] || !String(letter[key]).trim()) issues.push(`Missing letter block: ${key}.`);
  }

  if (letter.signature !== "Your Echo") issues.push("Letter signature must be 'Your Echo'.");

  const archetype = context.archetype.toLowerCase().trim() as Archetype;
  if (!letter.identity.includes(getArchetypeBlock(archetype))) {
    issues.push("Letter does not use the archetype block for this profile.");
  }

  const habitLine =
    LETTER_HABIT[context.habit.toLowerCase().trim()] ?? LETTER_HABIT_FALLBACK;
  if (!letter.identity.includes(habitLine)) {
    issues.push("Letter does not use the habit line for this profile.");
  }

  if (letter.fear !== getFearBlock(context.fear, (context.fearType as FearType) ?? null)) {
    issues.push("Letter does not use the fear block for this fear.");
  }

  if (letter.turningPoint !== getTurningPointBlock(context)) {
    issues.push("Letter does not use the turning point for this future.");
  }

  const future = context.selectedFuture.toLowerCase().trim() as FutureType;
  if (!letter.gratitude.includes(LETTER_GRATITUDE[future] ?? LETTER_GRATITUDE.waiting)) {
    issues.push("Letter does not thank the chosen future.");
  }
  if (!letter.gratitude.includes(LETTER_GRATITUDE_ARCHETYPE[archetype] ?? LETTER_GRATITUDE_ARCHETYPE.dreamer)) {
    issues.push("Letter does not use the archetype gratitude line.");
  }

  const dreamQuote = context.dream?.trim() ? quoteExcerpt(context.dream, 24) : "";
  if (dreamQuote && !letter.identity.includes(dreamQuote)) {
    issues.push("Letter does not quote the dream.");
  }

  for (const pattern of FORBIDDEN_PREDICTION_PATTERNS) {
    if (pattern.test(fullText)) {
      issues.push(`Forbidden prediction or certainty detected: ${pattern.source}`);
    }
  }

  const score = Math.max(0, 100 - issues.length * 15);

  return {
    valid: issues.length === 0,
    score,
    issues,
    wordCount,
  };
}
