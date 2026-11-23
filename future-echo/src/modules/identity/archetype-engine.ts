import type { Archetype } from "@/types/identity";

export function detectArchetype(dream: string, path: string): Archetype {
  const text = `${dream} ${path}`.toLowerCase();

  if (text.includes("build") || text.includes("startup") || text.includes("product")) {
    return "builder";
  }

  if (text.includes("create") || text.includes("design") || text.includes("art") || text.includes("write")) {
    return "creator";
  }

  if (text.includes("travel") || text.includes("explore") || text.includes("world")) {
    return "explorer";
  }

  if (text.includes("help") || text.includes("heal") || text.includes("care") || text.includes("teach")) {
    return "caregiver";
  }

  if (text.includes("meaning") || text.includes("purpose") || text.includes("truth") || text.includes("why")) {
    return "seeker";
  }

  if (text.includes("again") || text.includes("restart") || text.includes("change") || text.includes("rebuild")) {
    return "rebuilder";
  }

  return "dreamer";
}
