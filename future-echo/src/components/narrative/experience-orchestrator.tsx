"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { OpeningScene } from "@/scenes/opening/OpeningScene";
import { ObservatoryScene } from "@/scenes/observatory/ObservatoryScene";
import { ReflectionScene } from "@/scenes/reflection/ReflectionScene";
import { ConstellationScene } from "@/scenes/constellation/ConstellationScene";
import { FractureScene } from "@/scenes/fracture/FractureScene";
import { WaitingRoomScene } from "@/scenes/waiting-room/waiting-room-scene";
import { EchoScene } from "@/scenes/echo/EchoScene";
import { LetterScene } from "@/scenes/letter/letter-scene";
import { PromiseScene } from "@/scenes/promise/PromiseScene";
import { FinaleScene } from "@/scenes/finale/FinaleScene";
import { sceneTransition } from "@/motion/transitions";

export function ExperienceOrchestrator() {
  const scene = useExperienceStore((state) => state.currentScene);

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
  );
}
