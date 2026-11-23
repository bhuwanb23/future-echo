"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MemoryFragmentData } from "@/types/waiting";

interface MemoryFragmentProps {
  accent: string;
  fragment: MemoryFragmentData;
  index: number;
}

export function MemoryFragment({
  accent,
  fragment,
  index,
}: MemoryFragmentProps) {
  const reduceMotion = useReducedMotion();
  const { opacity, position, lifetime } = fragment;

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={
          reduceMotion
            ? { opacity }
            : {
                opacity: [0, opacity, opacity * 0.45, opacity],
                y: [4, -5, 4],
              }
        }
        transition={
          reduceMotion
            ? { duration: 1.2 }
            : {
                duration: lifetime,
                delay: index * 0.85,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.18, 0.58, 1],
              }
        }
        className="w-28 rounded-sm border border-white/[0.08] bg-white/[0.018] px-2.5 py-2 backdrop-blur-[1px] md:w-40 md:px-3 md:py-2.5"
        style={{ borderColor: `${accent}1f` }}
      >
        <div className="flex items-start gap-2">
          <span
            className="mt-1 h-1 w-1 shrink-0 rounded-full"
            style={{ backgroundColor: `${accent}8c` }}
          />
          <p className="text-[8px] leading-relaxed tracking-[0.18em] text-white/65 uppercase md:text-[10px]">
            {fragment.title}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
