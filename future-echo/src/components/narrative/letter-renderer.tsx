"use client";

import { motion } from "framer-motion";
import type { GeneratedLetter } from "@/types/letter";
import { letterReveal } from "@/motion/letter";

interface LetterRendererProps {
  letter: GeneratedLetter;
}

const sections: Array<{ key: keyof GeneratedLetter; label?: string }> = [
  { key: "title" },
  { key: "recognition" },
  { key: "identity" },
  { key: "fear" },
  { key: "truth" },
  { key: "turningPoint" },
  { key: "becoming" },
  { key: "gratitude" },
  { key: "closing" },
  { key: "signature" },
];

export function LetterRenderer({ letter }: LetterRendererProps) {
  return (
    <motion.article
      {...letterReveal.paper}
      className="letter-surface mx-auto w-full max-w-[720px] rounded-[24px] border border-white/12 bg-white/[0.06] px-8 py-10 backdrop-blur-[18px] shadow-[0_24px_80px_rgba(0,0,0,0.45)] md:px-12 md:py-14"
    >
      <motion.div {...letterReveal.unfold}>
        {sections.map((section) => {
          const value = letter[section.key];
          if (!value) return null;
          const isTitle = section.key === "title";
          const isSignature = section.key === "signature";

          return (
            <motion.section
              key={section.key}
              {...(isTitle ? letterReveal.title : letterReveal.body)}
              className={
                isTitle
                  ? "mb-8 text-center text-2xl font-semibold tracking-wide text-[#F5E7C6] md:text-3xl"
                  : isSignature
                    ? "mt-8 text-right text-sm italic text-white/60"
                    : "mb-7 whitespace-pre-line text-base leading-8 text-white/85 md:text-lg"
              }
            >
              {value}
            </motion.section>
          );
        })}
      </motion.div>
    </motion.article>
  );
}