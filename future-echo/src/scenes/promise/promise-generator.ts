import type { LetterContext } from "@/types/letter";

const habitAction: Record<string, string> = {
  building: "build one small thing",
  learning: "learn one new idea",
  reflecting: "write one honest reflection",
  connecting: "reach out to one person",
  avoiding: "take one step you have been avoiding",
};

export function suggestPromise(context: LetterContext): string {
  const dream = context.dream.trim() || "the future you chose";
  const habit = context.habit.toLowerCase().trim();
  const action = habitAction[habit] ?? "take one small step";
  return `I will ${action} this week toward ${dream}.`;
}