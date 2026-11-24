"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useEffect } from "react";
import dynamic from "next/dynamic";

const OpeningScene = dynamic(() => import("@/scenes/opening/OpeningScene").then((m) => m.OpeningScene), { ssr: false });
const ObservatoryScene = dynamic(() => import("@/scenes/observatory/ObservatoryScene").then((m) => m.ObservatoryScene), { ssr: false });
const ReflectionScene = dynamic(() => import("@/scenes/reflection/ReflectionScene").then((m) => m.ReflectionScene), { ssr: false });
const ConstellationScene = dynamic(() => import("@/scenes/constellation/ConstellationScene").then((m) => m.ConstellationScene), { ssr: false });
const FractureScene = dynamic(() => import("@/scenes/fracture/FractureScene").then((m) => m.FractureScene), { ssr: false });
const WaitingRoomScene = dynamic(() => import("@/scenes/waiting-room/waiting-room-scene").then((m) => m.WaitingRoomScene), { ssr: false });
const EchoScene = dynamic(() => import("@/scenes/echo/EchoScene").then((m) => m.EchoScene), { ssr: false });
const LetterScene = dynamic(() => import("@/scenes/letter/letter-scene").then((m) => m.LetterScene), { ssr: false });
const PromiseScene = dynamic(() => import("@/scenes/promise/PromiseScene").then((m) => m.PromiseScene), { ssr: false });
const FinaleScene = dynamic(() => import("@/scenes/finale/FinaleScene").then((m) => m.FinaleScene), { ssr: false });
import { AudioControls } from "@/components/audio/audio-controls";
import { audioManager } from "@/audio/audio-singleton";
import { SCENE_AUDIO } from "@/audio/router";
import { sceneTransition } from "@/motion/transitions";
import { saveProgress, loadProgress } from "@/lib/autosave";

export function ExperienceOrchestrator() {
  const scene = useExperienceStore((state) => state.currentScene);

  useEffect(() => {
    loadProgress();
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
    default:
      content = <OpeningScene />;
  }

  return (
    <>
      <AudioControls />
      <AnimatePresence mode="wait">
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
