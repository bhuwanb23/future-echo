"use client";

import { useEffect, useState } from "react";
import { useProfileStore } from "@/stores/profile-store";
import { useReflectionStore } from "@/stores/reflection-store";
import { useExperienceStore } from "@/stores/experience-store";
import { dreamSchema } from "@/lib/validation/reflection";
import { ReflectionLayout } from "@/components/narrative/reflection-layout";
import { ReflectionNavigation } from "@/components/narrative/reflection-navigation";

const placeholders = [
  "Build something meaningful",
  "Create work people remember",
  "Explore beyond certainty",
  "Help people heal",
  "Leave something behind worth finding",
];

export function DreamStep() {
  const dream = useProfileStore((state) => state.profile?.dream ?? "");
  const setDream = useProfileStore((state) => state.setDream);
  const next = useReflectionStore((state) => state.next);
  const setScene = useExperienceStore((state) => state.setScene);

  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPlaceholderIndex((index) => (index + 1) % placeholders.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  const validation = dreamSchema.safeParse(dream);
  const canContinue = validation.success;
  const message = validation.success ? null : validation.error.issues[0]?.message ?? null;

  return (
    <ReflectionLayout
      question="What future calls to you?"
      progress={1}
      total={5}
      navigation={
        <ReflectionNavigation
          onBack={() => setScene("observatory")}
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
          value={dream}
          onChange={(event) => setDream(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && canContinue) {
              event.preventDefault();
              next();
            }
          }}
          placeholder={placeholders[placeholderIndex]}
          aria-label="Dream for your future"
          className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-lg outline-none transition focus:border-cyan-200 focus:ring-2 focus:ring-cyan-200/30"
          maxLength={200}
          autoFocus
        />
        {message && <p className="text-sm text-white/60">{message}</p>}
      </div>
    </ReflectionLayout>
  );
}
