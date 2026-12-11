"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import { buildRunReport } from "@/experience/flow";
import { loadCapsule } from "@/scenes/promise/time-capsule";

/**
 * Stage 2 scene orchestration.
 *
 * Transition contract (see `src/experience/flow.ts` for the full contract):
 * guard check → exit (AnimatePresence `mode="wait"` plays the outgoing
 * scene's exit to completion) → mount (lazy import resolves, scene
 * effects run their enter behaviour) → enter. A scene that fails its
 * guard never unmounts the working one, and navigation is fail-closed.
 */

const OpeningScene = dynamic(() => import("@/scenes/opening/OpeningScene").then((m) => m.OpeningScene), { ssr: false });
const ObservatoryScene = dynamic(() => import("@/scenes/observatory/ObservatoryScene").then((m) => m.ObservatoryScene), { ssr: false });
const ReflectionScene = dynamic(() => import("@/scenes/reflection/ReflectionScene").then((m) => m.ReflectionScene), { ssr: false });
const ConstellationScene = dynamic(() => import("@/scenes/constellation/ConstellationScene").then((m) => m.ConstellationScene), { ssr: false });
const FractureScene = dynamic(() => import("@/scenes/fracture/FractureScene").then((m) => m.FractureScene), { ssr: false });
const WaitingRoomScene = dynamic(() => import("@/scenes/waiting-room/waiting-room-scene").then((m) => m.WaitingRoomScene), { ssr: false });
const EchoScene = dynamic(() => import("@/scenes/echo/EchoScene").then((m) => m.EchoScene), { ssr: false });
const LetterScene = dynamic(() => import("@/scenes/letter/letter-scene").then((m) => m.LetterScene), { ssr: false });
const PromiseScene = dynamic(() => import("@/scenes/promise/promise-scene").then((m) => m.PromiseScene), { ssr: false });
const FinaleScene = dynamic(() => import("@/scenes/finale/FinaleScene").then((m) => m.FinaleScene), { ssr: false });
const ReturnScene = dynamic(() => import("@/scenes/return/ReturnScene").then((m) => m.ReturnScene), { ssr: false });
import { AudioControls } from "@/components/audio/audio-controls";
import { audioManager } from "@/audio/audio-singleton";
import { SCENE_AUDIO } from "@/audio/router";
import { sceneTransition } from "@/motion/transitions";
import { saveProgress, loadProgress } from "@/lib/autosave";

export function ExperienceOrchestrator() {
  const scene = useExperienceStore((state) => state.currentScene);

  useEffect(() => {
    loadProgress();
    // Stage 2.9: a completed journey resumes on the return visit, never by
    // replaying the flow. The capsule is the completion signal: deriveScene
    // only lands on `return` when capsuleSealed is true, and that truth
    // lives in the sealed capsule (and the promise it reconstructs), so
    // pass it explicitly for the boot restore.
    const capsule = loadCapsule();
    useExperienceStore.getState().resume({ capsuleSealed: Boolean(capsule) });

    const interval = window.setInterval(saveProgress, 2000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const track = SCENE_AUDIO[scene] ?? "silence";
    void audioManager.playScene(track === "silence" ? "opening" : track).catch(() => undefined);
  }, [scene]);

  useEffect(() => {
    const unlock = () => {
      void audioManager.playScene(SCENE_AUDIO[scene] ?? "opening").catch(() => undefined);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, [scene]);

  // Stage 2.11: measured pacing per run, against the documented and
  // judge-cut budgets. Reported in the console (never shown to users);
  // `buildRunReport` is unit-tested with synthetic dwell.
  useEffect(() => {
    if (scene !== "finale" && scene !== "return") return;
    const report = buildRunReport(useExperienceStore.getState().dwellMs);
    console.info(
      "[Future Echo] run pacing:",
      `${report.measuredSeconds}s measured vs ${report.judgeCutBudgetSeconds}s judge cut / ${report.fullBudgetSeconds}s full budget`,
      report.withinJudgeCut ? "(within judge cut)" : "(over judge cut)",
      report.scenes
        .filter((entry) => entry.measuredSeconds > 0)
        .map((entry) => `${entry.scene}:${entry.measuredSeconds}s`)
        .join(" "),
    );
  }, [scene]);

  let content = <OpeningScene />;

  switch (scene) {
    case "observatory":
      content = <ObservatoryScene />;
      break;
    case "reflection":
      content = <ReflectionScene />;
      break;
    case "constellation":
      content = <ConstellationScene />;
      break;
    case "fracture":
      content = <FractureScene />;
      break;
    case "waiting-room":
      content = <WaitingRoomScene />;
      break;
    case "echo":
      content = <EchoScene />;
      break;
    case "letter":
      content = <LetterScene />;
      break;
    case "promise":
      content = <PromiseScene />;
      break;
    case "finale":
      content = <FinaleScene />;
      break;
    case "return":
      content = <ReturnScene />;
      break;
    default:
      content = <OpeningScene />;
  }

  return (
    <>
      <AudioControls />
      <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={scene}
        initial={sceneTransition.initial}
        animate={sceneTransition.animate}
        exit={sceneTransition.exit}
        transition={sceneTransition.transition}
      >
        {content}
      </motion.div>
    </AnimatePresence>
    </>
  );
}
