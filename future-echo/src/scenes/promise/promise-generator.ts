import type { LetterContext } from "@/types/letter";
import { COPY } from "@/content/copy";

export function suggestPromise(context: LetterContext): string {
  const dream = context.dream.trim() || "the future you chose";
  const habit = context.habit.toLowerCase().trim();
  const action =
    COPY.promise.habitActions[habit as keyof typeof COPY.promise.habitActions] ??
    COPY.promise.fallbackAction;

  return `I will ${action} this week toward ${dream}.`;
}
