"use client";

import { useProfileStore } from "@/stores/profile-store";
import { useReflectionStore } from "@/stores/reflection-store";
import { pathSchema } from "@/lib/validation/reflection";
import { ReflectionLayout } from "@/components/narrative/reflection-layout";
import { ReflectionNavigation } from "@/components/narrative/reflection-navigation";
import { PathCard } from "@/components/ui/path-card";
import { COPY } from "@/content/copy";

const options = ["Student", "Professional", "Builder", "Creator", "Explorer"] as const;

export function PathStep() {
  const path = useProfileStore((state) => state.profile?.path ?? "");
  const setPath = useProfileStore((state) => state.setPath);
  const next = useReflectionStore((state) => state.next);
  const back = useReflectionStore((state) => state.back);

  const canContinue = pathSchema.safeParse(path).success;
  const message = canContinue ? null : COPY.reflection.path.message;

  return (
    <ReflectionLayout
      question={COPY.reflection.path.question}
      progress={3}
      total={5}
      navigation={
        <ReflectionNavigation
          onBack={back}
          onContinue={() => {
            if (canContinue) next();
          }}
          canContinue={canContinue}
        />
      }
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {options.map((option) => (
            <PathCard
              key={option}
              label={option}
              selected={path === option}
              onSelect={() => setPath(option)}
            />
          ))}
        </div>
        {message && <p className="text-sm text-white/60">{message}</p>}
      </div>
    </ReflectionLayout>
  );
}
