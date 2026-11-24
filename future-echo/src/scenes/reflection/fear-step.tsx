"use client";

import { useProfileStore } from "@/stores/profile-store";
import { useReflectionStore } from "@/stores/reflection-store";
import { fearSchema } from "@/lib/validation/reflection";
import { ReflectionLayout } from "@/components/narrative/reflection-layout";
import { ReflectionNavigation } from "@/components/narrative/reflection-navigation";

const placeholders = [
  "Someone who never tried",
  "Someone who settled",
  "Someone who gave up",
  "Someone who stopped growing",
];

export function FearStep() {
  const fear = useProfileStore((state) => state.profile?.fear ?? "");
  const setFear = useProfileStore((state) => state.setFear);
  const next = useReflectionStore((state) => state.next);
  const back = useReflectionStore((state) => state.back);

  const validation = fearSchema.safeParse(fear);
  const canContinue = validation.success;
  const message = validation.success ? null : validation.error.issues[0]?.message ?? null;

  return (
    <ReflectionLayout
      question="What are you most afraid of becoming?"
      progress={2}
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
        <input
          type="text"
          value={fear}
          onChange={(event) => setFear(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && canContinue) {
              event.preventDefault();
              next();
            }
          }}
          placeholder={placeholders[0]}
          aria-label="Fear of becoming"
          className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-lg outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/30"
          maxLength={200}
          autoFocus
        />
        {message && <p className="text-sm text-white/60">{message}</p>}
      </div>
    </ReflectionLayout>
  );
}
