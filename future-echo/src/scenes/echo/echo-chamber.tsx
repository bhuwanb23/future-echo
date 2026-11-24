"use client";

import { motion } from "framer-motion";

interface EchoChamberProps {
  accent: string;
}

export function EchoChamber({ accent }: EchoChamberProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#1a1308_0%,#0d0a05_42%,#050403_100%)]" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 18%, ${accent}22 0%, transparent 42%), radial-gradient(ellipse at 50% 100%, #000000 0%, transparent 70%)`,
        }}
      />

      <div className="absolute inset-x-[18%] top-[12%] h-[26%] rounded-t-[4rem] border border-[#FFE3A3]/18 bg-[linear-gradient(180deg,rgba(255,227,163,0.12),rgba(255,227,163,0.02))]" />
      <div className="absolute inset-x-[18%] top-[12%] h-px bg-[#FFE3A3]/25" />

      <div className="absolute left-1/2 top-[13%] h-16 w-44 -translate-x-1/2 rounded-full blur-2xl" style={{ background: `${accent}33` }} />

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[38%]"
        style={{
          background: "linear-gradient(180deg, transparent 0%, rgba(20,14,7,0.7) 100%)",
        }}
      />

      <div className="absolute inset-x-0 bottom-[34%] h-px bg-[#FFE3A3]/10" />

      <div className="absolute bottom-[18%] left-[22%] h-16 w-10 rounded-t-full border border-[#FFE3A3]/12 bg-[#120d06]/80" />
      <div className="absolute bottom-[18%] right-[22%] h-16 w-10 rounded-t-full border border-[#FFE3A3]/12 bg-[#120d06]/80" />
    </div>
  );
}