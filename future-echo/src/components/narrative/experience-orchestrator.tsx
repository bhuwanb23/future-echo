"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { OpeningScene } from "@/scenes/opening/OpeningScene";
import { ObservatoryScene } from "@/scenes/observatory/ObservatoryScene";
import { ReflectionScene } from "@/scenes/reflection/ReflectionScene";
import { ConstellationScene } from "@/scenes/constellation/ConstellationScene";
import { FractureScene } from "@/scenes/fracture/FractureScene";
import { WaitingRoomScene } from "@/scenes/waiting-room/waiting-room-scene";
import { useEffect } from "react";
import { EchoScene } from "@/scenes/echo/EchoScene";
import { LetterScene } from "@/scenes/letter/letter-scene";
import { PromiseScene } from "@/scenes/promise/PromiseScene";
import { FinaleScene } from "@/scenes/finale/FinaleScene";
import { AudioControls } from "@/components/audio/audio-controls";
import { audioManager } from "@/audio/audio-singleton";
import { SCENE_AUDIO } from "@/audio/router";
import { sceneTransition } from "@/motion/transitions";

export function ExperienceOrchestrator() {
  const scene = useExperienceStore((state) => state.currentScene);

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
