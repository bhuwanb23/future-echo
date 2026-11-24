"use client";

import { useExperienceStore } from "@/stores/experience-store";

export function PromiseScene() {
  const setScene = useExperienceStore((state) => state.setScene);

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[#0B1020] px-6 text-center text-white">
      <div className="max-w-2xl space-y-6">
        <h1 className="text-4xl font-semibold md:text-6xl">Leave A Promise</h1>
        <p className="text-lg text-white/70">
          The promise phase begins here. Your future is depending on you.
        </p>
        <button
          type="button"
          onClick={() => setScene("opening")}
          className="rounded-full border border-white/20 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100"
        >
          Return
        </button>
      </div>
    </section>
  );
}