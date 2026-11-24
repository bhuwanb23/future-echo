"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useExperienceStore } from "@/stores/experience-store";

const lines = [
  "Every future begins as a possibility.",
  "Most possibilities disappear without anyone noticing.",
  "People only arrive here at crossroads.",
  "Something brought you here.",
];

export function OpeningScene() {
  const setScene = useExperienceStore((state) => state.setScene);
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowContinue(true), 4200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B1020] px-6 text-center">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.9, delayChildren: 0.5 },
          },
        }}
        className="max-w-3xl space-y-6"
      >
        {lines.map((line) => (
          <motion.p
            key={line}
            variants={{
              hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
              show: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 1 },
              },
            }}
            className="text-2xl md:text-4xl"
          >
            {line}
          </motion.p>
        ))}

        {showContinue && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            onClick={() => setScene("observatory")}
            className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7FF]"
          >
            Continue
          </motion.button>
        )}
      </motion.div>
    </section>
  );
}
