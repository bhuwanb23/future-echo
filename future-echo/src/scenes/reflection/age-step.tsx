"use client";

import { useProfileStore } from "@/stores/profile-store";
import { useExperienceStore } from "@/stores/experience-store";
import { useReflectionStore } from "@/stores/reflection-store";
import { ageSchema } from "@/lib/validation/reflection";
import { buildConstellationSeed } from "@/modules/identity/constellation-seed";
import { queueIdentityAnalysis } from "@/modules/identity/analyze";
import { ReflectionLayout } from "@/components/narrative/reflection-layout";
import { ReflectionNavigation } from "@/components/narrative/reflection-navigation";
import { PathCard } from "@/components/ui/path-card";

const options = ["18-24", "25-34", "35-49", "50+"] as const;

export function AgeStep() {
  const profile = useProfileStore((state) => state.profile);
  const setAgeBracket = useProfileStore((state) => state.setAgeBracket);
  const setConstellationSeed = useProfileStore((state) => state.setConstellationSeed);
  const back = useReflectionStore((state) => state.back);
  const setScene = useExperienceStore((state) => state.setScene);

  const ageBracket = profile?.ageBracket ?? "";
  const canContinue = ageSchema.safeParse(ageBracket).success;
  const message = canContinue ? null : "Choose the chapter you are in.";

  const handleContinue = () => {
    if (!canContinue || !profile) return;

    const seed = buildConstellationSeed(profile);
    setConstellationSeed(seed);
    queueIdentityAnalysis(profile);
    setScene("constellation");
  };

  return (
    <ReflectionLayout
      question="Which chapter are you in?"
      progress={5}
      total={5}
      navigation={
        <ReflectionNavigation
          onBack={back}
          onContinue={handleContinue}
          canContinue={canContinue}
          continueLabel="Continue"
        />
      }
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {options.map((option) => (
            <PathCard
              key={option}
              label={option}
              selected={ageBracket === option}
              onSelect={() => setAgeBracket(option)}
            />
          ))}
        </div>
        {message && <p className="text-sm text-white/60">{message}</p>}
      </div>
    </ReflectionLayout>
  );
}
