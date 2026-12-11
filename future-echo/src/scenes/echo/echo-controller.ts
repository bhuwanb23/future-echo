"use client";

import { useEffect } from "react";
import { useFutureStore } from "@/stores/future-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useProfileStore } from "@/stores/profile-store";
import { useEchoStore } from "@/stores/echo-store";
import { useLetterStore } from "@/stores/letter-store";
import { useAnalyticsStore } from "@/stores/analytics-store";
import { buildEchoDialogue } from "@/modules/echo/dialogue-engine";
import { echoAudio } from "@/audio/echo-theme";
import { ECHO_ARRIVAL_MS } from "@/content/timing";

export function useEchoController() {
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const archetype = useIdentityStore((state) => state.archetype);
  const fearType = useIdentityStore((state) => state.fearType);
  const becomingStage = useIdentityStore((state) => state.becomingStage);
  const profile = useProfileStore((state) => state.profile);
  const setDialogue = useEchoStore((state) => state.setDialogue);
  const setRuntimeState = useEchoStore((state) => state.setRuntimeState);
  const resetEcho = useEchoStore((state) => state.reset);
  const resetLetter = useLetterStore((state) => state.reset);
  const track = useAnalyticsStore((state) => state.track);

  useEffect(() => {
    resetEcho();
    resetLetter();
    track("reached_echo_scene");

    const dialogue = buildEchoDialogue({
      archetype,
      fearType,
      becomingStage,
      selectedFuture,
      dream: profile?.dream,
      fear: profile?.fear,
    });

    setDialogue(dialogue);
    setRuntimeState("ARRIVAL");

    void echoAudio.start().catch(() => undefined);

    const startTimer = window.setTimeout(() => {
      setRuntimeState("GREETING");
    }, ECHO_ARRIVAL_MS);

    return () => {
      window.clearTimeout(startTimer);
      echoAudio.stop();
    };
  }, [
    archetype,
    fearType,
    becomingStage,
    selectedFuture,
    profile,
    setDialogue,
    setRuntimeState,
    resetEcho,
    resetLetter,
    track,
  ]);
}