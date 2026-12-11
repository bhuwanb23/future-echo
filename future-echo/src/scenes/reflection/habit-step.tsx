"use client";

import { useProfileStore } from "@/stores/profile-store";
import { useReflectionStore } from "@/stores/reflection-store";
import { habitSchema } from "@/lib/validation/reflection";
import { ReflectionLayout } from "@/components/narrative/reflection-layout";
import { ReflectionNavigation } from "@/components/narrative/reflection-navigation";
import { PathCard } from "@/components/ui/path-card";
import { COPY } from "@/content/copy";

const options = ["Building", "Learning", "Reflecting", "Connecting", "Avoiding"] as const;

export function HabitStep() {
  const habit = useProfileStore((state) => state.profile?.habit ?? "");
  const setHabit = useProfileStore((state) => state.setHabit);
  const next = useReflectionStore((state) => state.next);
  const back = useReflectionStore((state) => state.back);

  const canContinue = habitSchema.safeParse(habit).success;
  const message = canContinue ? null : COPY.reflection.habit.message;

  return (
    <ReflectionLayout
      question={COPY.reflection.habit.question}
      progress={4}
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
              selected={habit === option}
              onSelect={() => setHabit(option)}
            />
          ))}
        </div>
        {message && <p className="text-sm text-white/60">{message}</p>}
      </div>
    </ReflectionLayout>
  );
}
