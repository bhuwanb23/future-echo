"use client";

import { useExperienceStore } from "@/stores/experience-store";

export function ReflectionScene() {
  const setScene = useExperienceStore((state) => state.setScene);

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[#0B1020] px-6 text-center">
      <div className="max-w-2xl space-y-6">
        <h1 className="text-4xl font-semibold md:text-6xl">
          Reflection begins here.
        </h1>
        <p className="text-lg opacity-80">
          The next sprint will turn this space into your profile.
        </p>
        <button
          onClick={() => setScene("opening")}
          className="rounded-full border border-white/20 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100"
        >
          Return
        </button>
      </div>
    </section>
  );
}
