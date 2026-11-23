"use client";

import { motion } from "framer-motion";
import { MemoryFragment } from "@/scenes/waiting-room/memory-fragment";
import type {
  MemoryFragmentData,
  WaitingPhase,
} from "@/types/waiting";

interface MemoryFragmentsProps {
  accent: string;
  fragments: MemoryFragmentData[];
  phase: WaitingPhase;
}

export function MemoryFragments({
  accent,
  fragments,
  phase,
}: MemoryFragmentsProps) {
  const faded =
    phase === "darkest"
      ? 0.34
      : phase === "light" || phase === "echo"
        ? 0.28
        : 0.9;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: faded }}
      transition={{ duration: 3.6, ease: "easeInOut" }}
      className="pointer-events-none absolute inset-0 z-[8]"
    >
      {fragments.map((fragment, index) => (
        <MemoryFragment
          key={fragment.id}
          accent={accent}
          fragment={fragment}
          index={index}
        />
      ))}
    </motion.div>
  );
}
