"use client";

import { useEffect, useMemo } from "react";
import { useFutureStore } from "@/stores/future-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useProfileStore } from "@/stores/profile-store";
import { useLetterStore } from "@/stores/letter-store";
import { useAnalyticsStore } from "@/stores/analytics-store";
import { normalizeLetterContext, generateLetter } from "@/modules/letters/generate-letter";
import { evaluateLetter } from "@/modules/letters/letter-evaluator";
import type { LetterContext } from "@/types/letter";

export function useLetterController() {
  const storedContext = useLetterStore((state) => state.letterContext);
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const archetype = useIdentityStore((state) => state.archetype);
  const fearType = useIdentityStore((state) => state.fearType);
  const becomingStage = useIdentityStore((state) => state.becomingStage);
  const profile = useProfileStore((state) => state.profile);
  const track = useAnalyticsStore((state) => state.track);

  const context = useMemo<LetterContext>(() => {
    if (storedContext) return normalizeLetterContext(storedContext);

    return normalizeLetterContext({
      dream: profile?.dream ?? "",
      fear: profile?.fear ?? fearType ?? "",
      fearType,
      archetype: archetype ?? "dreamer",
      becomingStage: becomingStage ?? "awakening",
      selectedFuture: selectedFuture ?? "waiting",
      path: profile?.path ?? "",
      habit: profile?.habit ?? "",
    });
  }, [storedContext, selectedFuture, archetype, fearType, becomingStage, profile]);

  const letter = useMemo(() => generateLetter(context), [context]);
  const evaluation = useMemo(() => evaluateLetter(letter, context), [letter, context]);

  useEffect(() => {
    track("letter_generated");
  }, [context, track]);

  return { context, letter, evaluation };
}