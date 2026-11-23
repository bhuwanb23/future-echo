"use client";

import { motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useFutureStore } from "@/stores/future-store";
import { useWaitingStore } from "@/stores/waiting-store";
import type { FutureType } from "@/types/experience";

const copyByFuture: Record<FutureType, string> = {
  familiar: "The room remembers the life you almost accepted.",
  brave: "The room remembers the fear you stopped obeying.",
  waiting: "The room remembers the tomorrow you refused to postpone.",
};

const accentByFuture: Record<FutureType, string> = {
  familiar: "#6EE7FF",
  brave: "#FFD166",
  waiting: "#6B7280",
};

export function EchoScene() {
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const setScene = useExperienceStore((state) => state.setScene);
  const future = selectedFuture ?? "waiting";
  const accent = accentByFuture[future];

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070c] px-6 text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 54%, ${accent}18 0%, transparent 34%), radial-gradient(ellipse at 50% 100%, #0d1018 0%, #05070c 68%)`,
        }}
      />

      <div className="relative z-10 max-w-2xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4 }}
          className="mb-5 text-[10px] tracking-[0.4em] text-white/35 uppercase"
        >
          One future survived
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.6 }}
          className="text-5xl font-light tracking-wide md:text-7xl"
          style={{ color: accent }}
        >
          The Echo
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="mt-8 text-lg leading-relaxed text-white/68 md:text-xl"
        >
          {copyByFuture[future]}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1.6 }}
          className="mt-4 text-sm tracking-[0.18em] text-white/35 uppercase"
        >
          The chamber is listening.
        </motion.p>

        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 1.4 }}
          onClick={() => {
            useWaitingStore.getState().reset();
            setScene("waiting-room");
          }}
          className="mt-12 rounded-full border border-white/15 px-7 py-3 text-[10px] tracking-[0.24em] text-white/55 uppercase transition hover:border-white/35 hover:text-white/85"
        >
          Return to the light
        </motion.button>
      </div>
    </section>
  );
}
