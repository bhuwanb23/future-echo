"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useFutureStore } from "@/stores/future-store";
import { loadCapsule } from "@/scenes/promise/time-capsule";
import { getCompletedVisits, clearJourney } from "@/lib/autosave";
import { returnVisit, countdownText } from "@/experience/return-visit";
import { COPY } from "@/content/copy";
import { Starfield } from "@/components/constellation/starfield";

const { return: RETURN_COPY } = COPY;

export function ReturnScene() {
  const setScene = useExperienceStore((state) => state.setScene);
  const promise = useFutureStore((state) => state.promise);
  // localStorage is read lazily on first render (client-only scene): the
  // capsule and visit counter are external state, so they are not effects.
  const capsule = useMemo(() => loadCapsule(), []);
  const completedVisits = useMemo(() => getCompletedVisits(), []);

  const visit = useMemo(
    () => returnVisit(completedVisits, capsule?.reminderDate ?? promise?.reminderDate ?? null),
    [completedVisits, capsule, promise],
  );

  const sealedPromise = capsule?.promise ?? promise?.text ?? "";

  if (!capsule && !promise) {
    return (
      <section className="relative flex min-h-screen items-center justify-center bg-[#0B1020] px-6 text-center text-white">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-semibold md:text-6xl">{RETURN_COPY.missingHeadline}</h1>
          <button
            type="button"
            onClick={() => setScene("opening")}
            className="rounded-full border border-white/20 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100"
          >
            {RETURN_COPY.beginJourney}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B1020] px-6 py-16 text-white">
      <Starfield />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="space-y-4"
        >
          <p className="text-[10px] tracking-[0.35em] text-white/50 uppercase">
            {RETURN_COPY.eyebrow} · Visit {visit.visit} · {visit.name}
          </p>
          <h1 className="text-3xl font-semibold text-balance md:text-5xl">{visit.question}</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="space-y-3"
        >
          <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
            {RETURN_COPY.sealedPromise}
          </p>
          <p className="max-w-2xl text-xl leading-relaxed text-white/85 md:text-2xl">
            “{sealedPromise}”
          </p>
          <p className="text-sm tracking-[0.2em] text-[#FFE3A3]/80 uppercase">
            {countdownText(visit)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => setScene("finale")}
            className="rounded-full bg-[#FFD166]/15 px-6 py-3 text-[10px] tracking-[0.25em] text-[#FFE3A3] uppercase transition hover:bg-[#FFD166]/25"
          >
            {RETURN_COPY.readEnding}
          </button>
          <button
            type="button"
            onClick={clearJourney}
            className="rounded-full border border-white/20 px-6 py-3 text-[10px] tracking-[0.25em] text-white/70 uppercase transition hover:border-white/50"
          >
            {RETURN_COPY.beginAgain}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
