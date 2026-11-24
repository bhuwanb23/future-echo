"use client";

import { motion } from "framer-motion";

interface EchoProps {
  accent: string;
}

export function Echo({ accent }: EchoProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 0.68, scale: 1 }}
      transition={{ duration: 2.4, ease: "easeOut" }}
      className="pointer-events-none relative h-72 w-40 md:h-96 md:w-52"
    >
      <div
        className="absolute inset-0 rounded-[42%] blur-2xl"
        style={{
          background: `radial-gradient(ellipse at 50% 35%, ${accent}33 0%, transparent 62%)`,
        }}
      />
      <svg
        viewBox="0 0 160 320"
        className="absolute inset-0 h-full w-full"
        style={{ filter: "blur(0.35px)" }}
      >
        <defs>
          <linearGradient id="echo-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5E7C6" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#D8C7A0" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#8A7A5E" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="52" rx="24" ry="30" fill="url(#echo-body)" />
        <path
          d="M80 78 C62 78 52 92 48 118 L42 212 L58 218 L66 142 L70 292 L90 292 L94 142 L102 218 L118 212 L112 118 C108 92 98 78 80 78 Z"
          fill="url(#echo-body)"
        />
      </svg>
      <div
        className="absolute inset-x-0 bottom-0 h-16 rounded-full blur-xl"
        style={{ background: `${accent}22` }}
      />
    </motion.div>
  );
}