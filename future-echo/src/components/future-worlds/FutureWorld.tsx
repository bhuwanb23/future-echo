"use client";

import { motion } from "framer-motion";
import type { FutureType } from "@/types/experience";

interface FutureWorldProps {
  type: FutureType;
  title: string;
  description: string;
  color: string;
  motionLabel: string;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
}

export function FutureWorld({
  title,
  description,
  color,
  motionLabel,
  selected,
  dimmed,
  onSelect,
}: FutureWorldProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      animate={{
        scale: selected ? 1.12 : 1,
        opacity: dimmed ? 0.35 : 1,
        filter: selected ? "brightness(1.25)" : "brightness(1)",
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative h-80 overflow-hidden rounded-3xl border p-8 text-left backdrop-blur"
      style={{
        borderColor: `${color}66`,
        background: `radial-gradient(circle at 30% 20%, ${color}33, transparent 55%), rgba(255,255,255,0.03)`,
        boxShadow: selected ? `0 0 48px ${color}55` : "none",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.45) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          animation: "drift 18s linear infinite",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.3em]" style={{ color }}>
            {motionLabel}
          </p>
          <h3 className="mb-4 text-3xl font-semibold">{title}</h3>
          <p className="whitespace-pre-line text-base leading-relaxed text-white/75">
            {description}
          </p>
        </div>
        <p className="text-sm uppercase tracking-[0.2em]" style={{ color }}>
          Select
        </p>
      </div>
    </motion.button>
  );
}
