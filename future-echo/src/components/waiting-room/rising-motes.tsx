"use client";

import type { CSSProperties } from "react";
import type { WaitingPhase } from "@/types/waiting";

interface RisingMotesProps {
  phase: WaitingPhase;
}

const motes = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: 50 + ((index * 29) % 36) - 18,
  bottom: 26 + (index % 6),
  drift: ((index % 2 === 0 ? 1 : -1) * (8 + (index % 7) * 2)),
  duration: 5.5 + (index % 5),
  delay: (index % 8) * 0.45,
  size: index % 5 === 0 ? 2 : 1,
}));

export function RisingMotes({ phase }: RisingMotesProps) {
  if (phase !== "light" && phase !== "echo") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[7] overflow-hidden"
    >
      {motes.map((mote) => (
        <span
          key={mote.id}
          className="absolute rounded-full bg-[#FFD166]"
          style={{
            left: `${mote.left}%`,
            bottom: `${mote.bottom}%`,
            width: mote.size,
            height: mote.size,
            animation: `waiting-rise ${mote.duration}s ease-out ${mote.delay}s infinite`,
            "--waiting-drift": `${mote.drift}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
