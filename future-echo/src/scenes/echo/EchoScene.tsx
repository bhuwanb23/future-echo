"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useFutureStore } from "@/stores/future-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useProfileStore } from "@/stores/profile-store";
import { useEchoStore } from "@/stores/echo-store";
import { useLetterStore } from "@/stores/letter-store";
import { useAnalyticsStore } from "@/stores/analytics-store";
import { useEchoController } from "./echo-controller";
import { echoAudio } from "@/audio/echo-theme";
import { EchoChamber } from "./echo-chamber";
import { Echo } from "@/components/narrative/echo";
import { SharedConstellation } from "@/components/narrative/shared-constellation";
import type { FutureType } from "@/types/experience";

const accentByFuture: Record<FutureType, string> = {
  familiar: "#6EE7FF",
  brave: "#FFD166",
  waiting: "#B8A07A",
};

export function EchoScene() {
  useEchoController();

  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const archetype = useIdentityStore((state) => state.archetype);
  const fearType = useIdentityStore((state) => state.fearType);
  const becomingStage = useIdentityStore((state) => state.becomingStage);
  const profile = useProfileStore((state) => state.profile);
  const runtimeState = useEchoStore((state) => state.runtimeState);
  const dialogue = useEchoStore((state) => state.dialogue);
  const currentIndex = useEchoStore((state) => state.currentIndex);
  const advance = useEchoStore((state) => state.advance);
  const setRuntimeState = useEchoStore((state) => state.setRuntimeState);
  const setLetterContext = useLetterStore((state) => state.setLetterContext);
  const track = useAnalyticsStore((state) => state.track);
  const setScene = useExperienceStore((state) => state.setScene);

  const future = selectedFuture ?? "waiting";
  const accent = accentByFuture[future];

  const currentNode = dialogue[currentIndex];

  useEffect(() => {
    if (runtimeState === "ARRIVAL" || runtimeState === "LETTER_TRANSITION" || dialogue.length === 0) return;

    if (currentIndex <= 1) setRuntimeState("GREETING");
    else if (currentIndex <= 3) setRuntimeState("RECOGNITION");
    else if (currentIndex === 4) setRuntimeState("TRUTH");
    else if (currentIndex <= 8) setRuntimeState("REFLECTION");
    else setRuntimeState("INVITATION");

    const timer = window.setTimeout(() => {
      if (currentIndex < dialogue.length - 1) {
        advance();
      } else {
        setLetterContext({
          archetype: archetype ?? "dreamer",
          fear: fearType ?? profile?.fear ?? "",
          becomingStage: becomingStage ?? "awakening",
          selectedFuture: selectedFuture ?? "waiting",
          dream: profile?.dream ?? "",
          path: profile?.path ?? "",
          habit: profile?.habit ?? "",
        });
        setRuntimeState("LETTER_TRANSITION");
        track("finished_dialogue");
        track("started_letter");
      }
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [
    runtimeState,
    currentIndex,
    dialogue.length,
    advance,
    setRuntimeState,
    setLetterContext,
    archetype,
    fearType,
    becomingStage,
    selectedFuture,
    profile,
    track,
  ]);

  useEffect(() => {
    if (runtimeState === "ARRIVAL") return;
    echoAudio.setVolume(0.04);
    return () => echoAudio.setVolume(0.05);
  }, [runtimeState]);

  const showDialogue = runtimeState !== "ARRIVAL" && currentNode;

  const letterReady = runtimeState === "LETTER_TRANSITION";

  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      <EchoChamber accent={accent} />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 1.6 }}
          className="text-[10px] tracking-[0.45em] uppercase"
          style={{ color: accent }}
        >
          The Echo
        </motion.p>

        <Echo accent={accent} />

        <div className="min-h-[7rem] max-w-3xl">
          <AnimatePresence mode="wait">
            {showDialogue && (
              <motion.p
                key={currentNode.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="text-2xl leading-relaxed text-balance text-[#F5E7C6] md:text-4xl"
              >
                {currentNode.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <SharedConstellation />

        {letterReady && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6 }}
            className="mt-2 max-w-xl space-y-5"
          >
            <p className="text-base leading-relaxed text-white/70 md:text-lg">
              The conversation has become a letter. It is waiting for you.
            </p>
            <button
              type="button"
              onClick={() => setScene("letter")}
              className="rounded-full border border-[#FFD166]/35 px-7 py-3 text-[10px] tracking-[0.25em] text-[#FFE3A3] uppercase transition hover:border-[#FFD166]/70"
            >
              Return to the beginning
            </button>
          </motion.div>
        )}

        {!letterReady && showDialogue && (
          <button
            type="button"
            onClick={advance}
            className="text-[10px] tracking-[0.3em] text-white/35 uppercase transition hover:text-white/65"
          >
            Continue
          </button>
        )}
      </div>
    </section>
  );
}