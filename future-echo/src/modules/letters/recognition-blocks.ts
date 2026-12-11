import { LETTER_RECOGNITION } from "@/content/letters";
import type { BecomingStage } from "@/types/identity";
import type { LetterContext } from "@/types/letter";

const stages: BecomingStage[] = [
  "awakening",
  "exploration",
  "commitment",
  "becoming",
  "stewardship",
];

export function getRecognitionBlock(context: LetterContext): string {
  const stage = context.becomingStage.toLowerCase().trim() as BecomingStage;
  return stages.includes(stage) ? LETTER_RECOGNITION[stage] : LETTER_RECOGNITION.awakening;
}
