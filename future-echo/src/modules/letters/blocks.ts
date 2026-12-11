import type { LetterContext } from "@/types/letter";
import type { Archetype, BecomingStage } from "@/types/identity";
import type { FutureType } from "@/types/experience";
import { quoteExcerpt } from "@/content";
import {
  LETTER_ARCHETYPE,
  LETTER_BECOMING,
  LETTER_CLOSING,
  LETTER_DREAM_FALLBACK,
  LETTER_DREAM_TEMPLATE,
  LETTER_GRATITUDE,
  LETTER_GRATITUDE_ARCHETYPE,
  LETTER_GRATITUDE_UNIVERSAL,
  LETTER_HABIT,
  LETTER_HABIT_FALLBACK,
  LETTER_SIGNATURE,
  LETTER_TITLE,
  LETTER_TRUTH,
} from "@/content/letters";
import { getRecognitionBlock } from "./recognition-blocks";
import { getFearBlock } from "./fear-blocks";
import { getTurningPointBlock } from "./turning-point-blocks";

function archetypeFor(value: string): Archetype {
  const key = value.toLowerCase().trim() as Archetype;
  return key in LETTER_ARCHETYPE ? key : "dreamer";
}

function futureFor(value: string): FutureType {
  const key = value.toLowerCase().trim() as FutureType;
  return key in LETTER_GRATITUDE ? key : "waiting";
}

/**
 * Assembles the eight letter blocks. Every block comes from
 * `src/content/letters.ts`; this function only chooses and joins.
 */
export function buildLetterBlocks(context: LetterContext) {
  const archetype = archetypeFor(context.archetype);
  const future = futureFor(context.selectedFuture);

  const dreamQuote = context.dream?.trim() ? quoteExcerpt(context.dream, 24) : "";
  const dreamLine = dreamQuote
    ? LETTER_DREAM_TEMPLATE.replace("{dream}", dreamQuote)
    : LETTER_DREAM_FALLBACK;

  const habitLine = LETTER_HABIT[context.habit.toLowerCase().trim()] ?? LETTER_HABIT_FALLBACK;

  return {
    title: LETTER_TITLE,
    recognition: getRecognitionBlock(context),
    identity: `${dreamLine}\n\n${LETTER_ARCHETYPE[archetype]}\n\n${habitLine}`,
    fear: getFearBlock(context.fear, context.fearType),
    truth: LETTER_TRUTH,
    turningPoint: getTurningPointBlock(context),
    becoming: LETTER_BECOMING,
    gratitude: `${LETTER_GRATITUDE[future]}\n\n${LETTER_GRATITUDE_UNIVERSAL}\n\n${LETTER_GRATITUDE_ARCHETYPE[archetype]}`,
    closing: LETTER_CLOSING,
    signature: LETTER_SIGNATURE,
  };
}

export type LetterBlocks = ReturnType<typeof buildLetterBlocks>;
export type LetterStage = BecomingStage;
