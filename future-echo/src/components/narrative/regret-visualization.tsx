"use client";

import { motion } from "framer-motion";
import type { WaitingPhase } from "@/types/waiting";

interface RegretVisualizationProps {
  phase: WaitingPhase;
}

const archCount = 5;

const visibilityByPhase: Record<WaitingPhase, number> = {
  arrival: 0,
  unchosen: 0.75,
  silence: 0.62,
  forgotten: 0.42,
  darkest: 0.28,
  light: 0.32,
  echo: 0,
};

export function RegretVisualization({ phase }: RegretVisualizationProps) {
  const visibility = visibilityByPhase[phase];

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: visibility }}
      transition={{ duration: 2.8, ease: "easeInOut" }}
      className="pointer-events-none absolute inset-x-0 bottom-[22%] z-[3] flex items-end justify-center gap-2 md:gap-7"
    >
      {Array.from({ length: archCount }, (_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.2, delay: index * 0.18 }}
          className="relative h-28 w-10 rounded-t-full border-x border-t border-white/[0.1] bg-gradient-to-t from-white/[0.04] to-transparent md:h-44 md:w-16"
        >
          <div className="absolute inset-x-2 bottom-0 h-px bg-white/[0.08]" />
          <div className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/20" />
        </motion.div>
      ))}
    </motion.div>
  );
}
