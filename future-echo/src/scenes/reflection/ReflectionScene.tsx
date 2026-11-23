"use client";

import { useProfileStore } from "@/stores/profile-store";
import { useReflectionStore } from "@/stores/reflection-store";
import { DreamStep } from "./dream-step";
import { FearStep } from "./fear-step";
import { PathStep } from "./path-step";
import { HabitStep } from "./habit-step";
import { AgeStep } from "./age-step";

export function ReflectionScene() {
  const currentStep = useReflectionStore((state) => state.currentStep);
  const constellationSeed = useProfileStore((state) => state.constellationSeed);

  if (constellationSeed) {
    return (
      <section className="relative flex min-h-screen items-center justify-center bg-[#0B1020] px-6 text-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-semibold md:text-6xl">
            Your constellation is forming.
          </h1>
          <p className="text-lg opacity-80">
            The Observatory has enough to begin.
          </p>
        </div>
      </section>
    );
  }

  switch (currentStep) {
    case "dream":
      return <DreamStep />;
    case "fear":
      return <FearStep />;
    case "path":
      return <PathStep />;
    case "habit":
      return <HabitStep />;
    case "age":
      return <AgeStep />;
    default:
      return <DreamStep />;
  }
}
