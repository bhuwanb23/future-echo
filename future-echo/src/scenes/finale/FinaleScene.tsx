"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useFutureStore } from "@/stores/future-store";
import { SharedConstellation } from "@/components/narrative/shared-constellation";
import { Starfield } from "@/components/constellation/starfield";
import { endingLines, finalMessage } from "@/scenes/promise/ending-controller";
import { recordCompletion, clearJourney } from "@/lib/autosave";
import { COPY } from "@/content/copy";
import { FINALE_OBSERVATORY_MS, FINALE_ENDING_MS } from "@/content/timing";

export function FinaleScene() {
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const setScene = useExperienceStore((state) => state.setScene);
  const [stage, setStage] = useState<"observatory" | "ending" | "black">("observatory");

  const starColor =
    selectedFuture === "familiar"
      ? "#6EE7FF"
      : selectedFuture === "brave"
        ? "#FFD166"
        : "#C084FC";

  useEffect(() => {
    // Stage 2.9: reaching the ending completes the journey exactly once
    // per sealed capsule; the return visit reads this counter.
    recordCompletion();

    const t1 = window.setTimeout(() => setStage("ending"), FINALE_OBSERVATORY_MS);
    const t2 = window.setTimeout(() => setStage("black"), FINALE_OBSERVATORY_MS + FINALE_ENDING_MS);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (stage === "black") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="flex flex-wrap items-center justify-center gap-3 px-6">
          <button
            type="button"
            onClick={() => setScene("return")}
            className="rounded-full border border-white/20 px-6 py-3 text-[10px] tracking-[0.25em] text-white/70 uppercase transition hover:border-white/50"
          >
            {COPY.finale.readEnding}
          </button>
          <button
            type="button"
            onClick={clearJourney}
            className="rounded-full border border-white/20 px-6 py-3 text-[10px] tracking-[0.25em] text-white/70 uppercase transition hover:border-white/50"
          >
            {COPY.finale.beginAgain}
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B1020] px-6 py-16 text-white">
      <Starfield />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-10">
        <div className="relative">
          <SharedConstellation />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: starColor, boxShadow: `0 0 40px ${starColor}` }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {stage === "observatory" && (
          <p className="text-center text-sm tracking-[0.3em] text-white/50 uppercase">
            {COPY.finale.promiseInConstellation}
          </p>
        )}

        {stage === "ending" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6 }}
            className="space-y-4 text-center"
          >
            {endingLines.map((line) => (
              <p key={line} className="text-xl text-white/85 md:text-2xl">
                {line}
              </p>
            ))}
            <p className="mt-6 whitespace-pre-line text-base text-white/60">{finalMessage}</p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => setScene("return")}
                className="rounded-full border border-white/20 px-6 py-3 text-[10px] tracking-[0.25em] text-white/70 uppercase transition hover:border-white/50"
              >
                {COPY.finale.readEnding}
              </button>
              <button
                type="button"
                onClick={clearJourney}
                className="rounded-full border border-white/20 px-6 py-3 text-[10px] tracking-[0.25em] text-white/70 uppercase transition hover:border-white/50"
              >
                {COPY.finale.beginAgain}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
