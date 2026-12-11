import { MEMORY_FRAGMENT_TITLES } from "@/content/fragments";
import type { Archetype } from "@/types/identity";
import type {
  MemoryFragmentData,
  MemoryFragmentPosition,
} from "@/types/waiting";

const placements: MemoryFragmentPosition[] = [
  { x: 9, y: 24 },
  { x: 22, y: 53 },
  { x: 80, y: 26 },
  { x: 75, y: 60 },
  { x: 11, y: 74 },
  { x: 68, y: 78 },
  { x: 36, y: 16 },
  { x: 55, y: 84 },
  { x: 7, y: 42 },
  { x: 79, y: 44 },
];

export function createMemoryFragments(
  archetype: Archetype,
): MemoryFragmentData[] {
  const titles = MEMORY_FRAGMENT_TITLES[archetype];

  return titles.map((title, index) => ({
    id: `${archetype}-${index}`,
    title,
    opacity: 0.24 + (index % 4) * 0.04,
    position: placements[index],
    lifetime: 14 + (index % 5) * 2,
  }));
}
