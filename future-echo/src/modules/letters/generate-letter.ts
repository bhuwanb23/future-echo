import type { FearType } from "@/types/identity";
import type { LetterContext, GeneratedLetter } from "@/types/letter";
import { buildLetterBlocks } from "./blocks";

export function normalizeLetterContext(input: Partial<LetterContext>): LetterContext {
  return {
    dream: input.dream?.trim() ?? "",
    fear: input.fear?.trim() ?? "",
    fearType: (input.fearType as FearType | null | undefined) ?? null,
    archetype: input.archetype?.trim() || "dreamer",
    becomingStage: input.becomingStage?.trim() || "awakening",
    selectedFuture: input.selectedFuture?.trim() || "waiting",
    path: input.path?.trim() || "Explorer",
    habit: input.habit?.trim() || "Reflecting",
  };
}

export function generateLetter(input: Partial<LetterContext>): GeneratedLetter {
  const context = normalizeLetterContext(input);
  return buildLetterBlocks(context);
}
