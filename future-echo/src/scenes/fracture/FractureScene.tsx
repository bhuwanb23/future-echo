"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useFractureStore } from "@/stores/fracture-store";
import { useFutureStore } from "@/stores/future-store";
import { useFractureController } from "./fracture-controller";
import { FractureCanvas } from "@/components/fracture/FractureParticles";
import { FutureSelector } from "@/components/future-worlds/FutureSelector";
import { fractureCaptions } from "@/motion/fracture";
import { COPY } from "@/content/copy";

export function FractureScene() {
  const setScene = useExperienceStore((state) => state.setScene);
  const phase = useFractureStore((state) => state.phase);
  const selectedFuture = useFutureStore((state) => state.selectedFuture);

  useFractureController();

  useEffect(() => {
    if (selectedFuture) {
      useFractureStore.getState().setPhase("selected");
    }
  }, [selectedFuture]);

  const showFutures = phase === "revealed" || phase === "selected";
  const showContinue = selectedFuture !== null;

  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">
      <FractureCanvas phase={phase} />

      <div className="pointer-events-none absolute inset-0">
        {phase === "singularity" && (
          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_80px_24px_rgba(255,255,255,0.9)]" />
        )}

        {phase === "fracturing" && (
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M50 0 L47 22 L53 44 L49 68 L51 100"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="0.45"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
            <motion.path
              d="M50 0 L54 18 L46 38 L52 60 L48 100"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.25"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 2.8, ease: "easeInOut", delay: 0.4 }}
            />
          </svg>
        )}
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16">
        <AnimatePresence mode="wait">
          {!showFutures && fractureCaptions[phase] && (
            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl text-center text-xl leading-relaxed text-white/85 md:text-3xl"
            >
              {fractureCaptions[phase]}
            </motion.p>
          )}
        </AnimatePresence>

        {showFutures && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-6xl"
          >
            <p className="mb-10 text-center text-xl text-white/80">
              {COPY.fracture.prompt}
            </p>
            <FutureSelector />
          </motion.div>
        )}

        {showContinue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-12"
          >
            <button
              type="button"
              onClick={() => setScene("waiting-room")}
              className="rounded-full border border-white/30 px-8 py-4 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7FF]"
            >
              {COPY.fracture.cta}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
