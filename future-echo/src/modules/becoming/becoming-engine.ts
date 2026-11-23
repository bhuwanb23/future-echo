import type { BecomingStage } from "@/types/identity";

export function detectBecomingStage(habit: string): BecomingStage {
  const value = habit.toLowerCase();

  if (value === "avoiding") return "awakening";
  if (value === "learning" || value === "reflecting") return "exploration";
  if (value === "building" || value === "connecting") return "commitment";

  return "awakening";
}
