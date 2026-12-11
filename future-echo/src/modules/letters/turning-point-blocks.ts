import { LETTER_TURNING_POINT } from "@/content/letters";
import type { FutureType } from "@/types/experience";
import type { LetterContext } from "@/types/letter";

export function getTurningPointBlock(context: LetterContext): string {
  const future = context.selectedFuture.toLowerCase().trim() as FutureType;
  return LETTER_TURNING_POINT[future] ?? LETTER_TURNING_POINT.waiting;
}
