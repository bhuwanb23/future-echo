"use client";

import { useMemo } from "react";
import type { Archetype } from "@/types/identity";
import type { WaitingPhase } from "@/types/waiting";
import { createMemoryFragments } from "@/modules/future/memory-fragments";
import { MemoryFragments } from "./memory-fragments";
import { RegretVisualization } from "./regret-visualization";

interface HallOfLivesProps {
  accent: string;
  archetype: Archetype;
  phase: WaitingPhase;
}

export function HallOfLives({
  accent,
  archetype,
  phase,
}: HallOfLivesProps) {
  const fragments = useMemo(
    () => createMemoryFragments(archetype),
    [archetype],
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[4]"
      aria-label="Hall of unchosen lives"
    >
      <RegretVisualization phase={phase} />
      <MemoryFragments accent={accent} fragments={fragments} phase={phase} />
    </div>
  );
}
