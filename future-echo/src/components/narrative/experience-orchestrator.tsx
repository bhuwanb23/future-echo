"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { OpeningScene } from "@/scenes/opening/OpeningScene";
import { ObservatoryScene } from "@/scenes/observatory/ObservatoryScene";
import { ReflectionScene } from "@/scenes/reflection/ReflectionScene";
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
