"use client";

import { useFutureStore } from "@/stores/future-store";
import { useExperienceStore } from "@/stores/experience-store";

export function FutureScene() {
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const setScene = useExperienceStore((state) => state.setScene);

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[#0B1020] px-6 text-center">
      <div className="max-w-2xl space-y-6">
        <h1 className="text-4xl font-semibold md:text-6xl">The Future You Chose</h1>
        <p className="text-lg opacity-80 capitalize">
          {selectedFuture ?? "A future is waiting."}
        </p>
        <button
          onClick={() => setScene("constellation")}
          className="rounded-full border border-white/20 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100"
        >
          Return
        </button>
      </div>
    </section>
  );
}
