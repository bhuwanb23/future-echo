import { LETTER_ARCHETYPE } from "@/content/letters";
import type { Archetype } from "@/types/identity";

export const archetypeBlocks = LETTER_ARCHETYPE;

export function getArchetypeBlock(archetype: string): string {
  const key = archetype.toLowerCase().trim() as Archetype;
  return LETTER_ARCHETYPE[key] ?? LETTER_ARCHETYPE.dreamer;
}
