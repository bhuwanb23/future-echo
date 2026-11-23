"use client";

import { motion } from "framer-motion";
import type { WaitingPhase } from "@/types/waiting";

interface HopeBeaconProps {
  phase: WaitingPhase;
}

export function HopeBeacon({ phase }: HopeBeaconProps) {
  const isPresent =
    phase === "darkest" || phase === "light" || phase === "echo";
  const isGrowing = phase === "light" || phase === "echo";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.35 }}
      animate={{
        opacity: isGrowing ? 1 : isPresent ? 0.18 : 0,
        scale: isGrowing ? 1 : isPresent ? 0.48 : 0.35,
      }}
      transition={{
        duration: isGrowing ? 4.8 : 2.4,
        ease: "easeOut",
      }}
      className="pointer-events-none absolute top-[47%] left-1/2 z-[5] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,209,102,0.38)_0%,rgba(255,184,107,0.14)_18%,rgba(255,184,107,0.05)_38%,transparent_68%)]" />
      <div className="absolute inset-[38%] rounded-full bg-[radial-gradient(circle,rgba(255,225,160,0.46)_0%,rgba(255,209,102,0.16)_45%,transparent_72%)]" />
      <div className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFE3A3] shadow-[0_0_28px_10px_rgba(255,209,102,0.62),0_0_90px_32px_rgba(255,184,107,0.24)]" />
      <div className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_4px_rgba(255,239,204,0.9)]" />
    </motion.div>
  );
}
