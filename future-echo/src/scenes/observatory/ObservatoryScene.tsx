"use client";

import { Atmosphere } from "@/components/narrative/atmosphere";
import { Starfield } from "@/components/constellation/starfield";
import { useExperienceStore } from "@/stores/experience-store";

export function ObservatoryScene() {
  const setScene = useExperienceStore((state) => state.setScene);

  return (
    <Atmosphere>
      <Starfield />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-4 text-5xl font-semibold md:text-7xl">
          Meet the person
          <br />
          you&apos;re becoming.
        </h1>
        <p className="mb-8 text-xl opacity-80">
          Every future begins as a possibility.
        </p>
        <button
          onClick={() => setScene("reflection")}
          className="rounded-full border border-white/20 px-8 py-4 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7FF]"
        >
          Enter The Observatory
        </button>
      </div>
    </Atmosphere>
  );
}
