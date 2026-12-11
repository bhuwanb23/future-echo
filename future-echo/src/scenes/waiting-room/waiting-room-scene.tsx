"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useFutureStore } from "@/stores/future-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useProfileStore } from "@/stores/profile-store";
import { useWaitingStore } from "@/stores/waiting-store";
import { detectArchetype } from "@/modules/identity/archetype-engine";
import { waitingCaptions } from "@/motion/waiting-timeline";
import { COPY } from "@/content/copy";
import { lightDialogue } from "@/modules/future/dialogue";
import { WaitingAtmosphere } from "@/components/waiting-room/waiting-atmosphere";
import { RisingMotes } from "@/components/waiting-room/rising-motes";
import { HallOfLives } from "@/components/narrative/hall-of-lives";
import { HopeBeacon } from "@/components/narrative/hope-beacon";
import { ForgottenFutureSequence } from "./forgotten-future";
import { useWaitingTimeline } from "./waiting-timeline";
import {
  getWaitingSilence,
  silenceVariables,
} from "./silence-system";
import { waitingRoomAudio } from "@/audio/waiting-room";
import type { FutureType } from "@/types/experience";

const accentForFuture: Record<FutureType, string> = {
  familiar: "#6EE7FF",
  brave: "#FFD166",
  waiting: "#6B7280",
};

export function WaitingRoomScene() {
  const phase = useWaitingStore((state) => state.phase);
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const storedArchetype = useIdentityStore((state) => state.archetype);
  const profile = useProfileStore((state) => state.profile);
  const setScene = useExperienceStore((state) => state.setScene);
  const [muted, setMuted] = useState(false);

  useWaitingTimeline();

  const archetype = useMemo(
    () =>
      storedArchetype ??
      (profile ? detectArchetype(profile.dream, profile.path) : "dreamer"),
    [profile, storedArchetype],
  );

  const accent = selectedFuture
    ? accentForFuture[selectedFuture]
    : accentForFuture.waiting;

  const silence = useMemo(() => getWaitingSilence(phase), [phase]);
  const caption = waitingCaptions[phase];
  const showHall = phase !== "arrival";
  const showEcho = phase === "echo";
  const showLightDialogue = phase === "light";

  useEffect(() => {
    const start = () => {
      void waitingRoomAudio.start().catch(() => undefined);
    };

    start();
    window.addEventListener("pointerdown", start, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", start);
      waitingRoomAudio.stop();
    };
  }, []);

  useEffect(() => {
    waitingRoomAudio.setAttenuation(silence.brightness);
  }, [silence.brightness]);

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    waitingRoomAudio.setMuted(nextMuted);

    if (!nextMuted) {
      void waitingRoomAudio.start().catch(() => undefined);
    }
  };

  return (
    <section
      data-phase={phase}
      className="relative min-h-screen overflow-hidden bg-[#05070c] text-white"
      style={silenceVariables(silence)}
    >
      <WaitingAtmosphere accent={accent} phase={phase} silence={silence} />

      {showHall && (
        <HallOfLives accent={accent} archetype={archetype} phase={phase} />
      )}

      <HopeBeacon phase={phase} />
      <RisingMotes phase={phase} />

      <div className="pointer-events-none absolute inset-x-0 top-6 z-40 flex justify-center">
        <p className="text-[9px] tracking-[0.42em] text-white/25 uppercase md:text-[10px]">
          {COPY.waiting.roomLabel}
        </p>
      </div>

      <div className="absolute top-5 right-5 z-40">
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={muted}
          aria-label={muted ? COPY.waiting.soundOnAria : COPY.waiting.soundOffAria}
          className="rounded-full border border-white/10 bg-black/10 px-3 py-2 text-[9px] tracking-[0.2em] text-white/45 uppercase backdrop-blur transition hover:border-white/25 hover:text-white/75"
        >
          {muted ? COPY.waiting.soundOff : COPY.waiting.soundOn}
        </button>
      </div>

      <div className="relative z-30 flex min-h-screen items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {caption && (
            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="max-w-2xl text-center text-xl leading-relaxed text-balance text-white/72 md:text-3xl"
            >
              {caption}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <ForgottenFutureSequence phase={phase} />

      <AnimatePresence>
        {showLightDialogue && (
          <motion.div
            key="light-dialogue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8 }}
            className="pointer-events-none absolute inset-x-6 bottom-[14%] z-30 mx-auto max-w-3xl text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 1.6 }}
              className="text-3xl font-light tracking-wide text-[#FFE3A3] drop-shadow-[0_0_24px_rgba(255,209,102,0.35)] md:text-5xl"
            >
              {lightDialogue.go}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.2, duration: 1.8 }}
              className="mt-4 text-base leading-relaxed text-white/65 text-balance md:text-xl"
            >
              {lightDialogue.reason}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showEcho && (
          <motion.div
            key="echo-threshold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2.2 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#05070c]/42 px-6 text-center backdrop-blur-[1px]"
          >
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="mb-4 text-[10px] tracking-[0.38em] text-[#FFD166]/70 uppercase"
            >
              {COPY.waiting.thresholdEyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 1.5 }}
              className="text-4xl font-light tracking-wide text-[#FFE3A3] md:text-6xl"
            >
              {COPY.waiting.thresholdHeadline}
            </motion.h1>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1.2 }}
              onClick={() => setScene("echo")}
              className="mt-10 rounded-full border border-[#FFD166]/35 bg-[#FFD166]/5 px-8 py-4 text-xs tracking-[0.25em] text-[#FFE3A3] uppercase transition hover:border-[#FFD166]/70 hover:bg-[#FFD166]/10"
            >
              {COPY.waiting.cta}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
