import type { LetterContext } from "@/types/letter";
import { getArchetypeBlock } from "./archetype-blocks";
import { getFearBlock } from "./fear-blocks";
import { getRecognitionBlock } from "./recognition-blocks";
import { getTurningPointBlock } from "./turning-point-blocks";
import { gratitudeByFuture, truthBlock } from "./templates";
import { CANONICAL_BECOMING_BLOCK, CANONICAL_CLOSING } from "./rules";

export function buildLetterBlocks(context: LetterContext) {
  const archetype = context.archetype || "dreamer";
  const future = context.selectedFuture || "waiting";
  const gratitude = gratitudeByFuture[future.toLowerCase()] ?? gratitudeByFuture.waiting;

  const identity = `${getArchetypeBlock(archetype)}\n\nYou are a ${archetype}.`;
  const dreamLine = context.dream?.trim()
    ? `The dream you carried was "${context.dream.trim()}". It did not disappear. It waited for practice.`
    : "The dream you carried did not disappear. It waited for practice.";

  return {
    title: "A Letter From Your Future",
    recognition: getRecognitionBlock(context),
    identity: `${identity}\n\n${dreamLine}`,
    fear: getFearBlock(context.fear),
    truth: truthBlock,
    turningPoint: getTurningPointBlock(context),
    becoming: CANONICAL_BECOMING_BLOCK,
    gratitude,
    closing: CANONICAL_CLOSING,
    signature: "— Echo",
  };
}