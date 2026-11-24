import type { LetterContext } from "@/types/letter";

const recognitionByStage: Record<string, string> = {
  awakening: `I remember exactly where you were.

Standing between possibilities, trying to move forward without knowing which direction mattered most.

You were not lost. You were listening.`,

  exploration: `I remember the restless middle.

You had enough awareness to see the gap, but not enough certainty to close it.

You were already becoming, even when it felt like waiting.`,

  commitment: `I remember when possibility started turning into practice.

You stopped asking whether you were ready and began building evidence through action.

That shift was quieter than you expected.`,

  becoming: `I remember the moment you stopped negotiating with your future.

You were no longer trying to become someone else. You were finally allowing yourself to arrive.`,

  stewardship: `I remember when the work became larger than your fear.

You were no longer only building a life for yourself. You were carrying something that could outlast you.`,
};

export function getRecognitionBlock(context: LetterContext): string {
  const stage = context.becomingStage.toLowerCase().trim();
  return recognitionByStage[stage] ?? recognitionByStage.awakening;
}