"use client";

import { useEffect, useState } from "react";
import { useExperienceStore } from "@/stores/experience-store";
import { useAnalyticsStore } from "@/stores/analytics-store";
import { useLetterController } from "./letter-controller";
import { LetterRenderer } from "@/components/narrative/letter-renderer";

export function LetterScene() {
  const setScene = useExperienceStore((state) => state.setScene);
  const track = useAnalyticsStore((state) => state.track);
  const { context, letter, evaluation } = useLetterController();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      track("letter_fully_read");
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [track]);

  const handleSave = () => {
    if (!letter) return;
    window.localStorage.setItem(
      "future-echo-letter",
      JSON.stringify({
        letter,
        createdAt: new Date().toISOString(),
        future: context.selectedFuture,
      }),
    );
    setSaved(true);
    track("letter_saved");
  };

  const handleExport = () => {
    track("letter_exported");
    window.print();
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0a0a] px-6 py-16 text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8">
        {letter ? <LetterRenderer letter={letter} /> : <p className="text-white/60">Preparing your letter...</p>}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full border border-[#FFD166]/40 px-6 py-3 text-[10px] tracking-[0.25em] text-[#FFE3A3] uppercase transition hover:border-[#FFD166]/80"
          >
            {saved ? "Letter Kept" : "Keep This Letter"}
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="rounded-full border border-white/20 px-6 py-3 text-[10px] tracking-[0.25em] text-white/70 uppercase transition hover:border-white/50"
          >
            Export / Print
          </button>
          <button
            type="button"
            onClick={() => {
              track("letter_fully_read");
              setScene("promise");
            }}
            className="rounded-full bg-[#FFD166]/15 px-6 py-3 text-[10px] tracking-[0.25em] text-[#FFE3A3] uppercase transition hover:bg-[#FFD166]/25"
          >
            Leave A Promise
          </button>
        </div>

        {evaluation && evaluation.issues.length > 0 && (
          <p className="max-w-xl text-center text-xs text-white/35">
            Quality check: {evaluation.issues.join(" ")}
          </p>
        )}
      </div>
    </section>
  );
}