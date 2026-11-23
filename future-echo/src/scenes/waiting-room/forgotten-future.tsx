"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ForgottenFuture as ForgottenFutureFigure } from "@/components/narrative/forgotten-future";
import { forgottenFutureDialogue } from "@/modules/future/dialogue";
import type { WaitingPhase } from "@/types/waiting";

interface ForgottenFutureSequenceProps {
  phase: WaitingPhase;
}

export function ForgottenFutureSequence({
  phase,
}: ForgottenFutureSequenceProps) {
  const [blockIndex, setBlockIndex] = useState(0);

  useEffect(() => {
    if (phase !== "forgotten") return;

    const second = window.setTimeout(() => setBlockIndex(1), 3200);
    const third = window.setTimeout(() => setBlockIndex(2), 7200);

    return () => {
      window.clearTimeout(second);
      window.clearTimeout(third);
    };
  }, [phase]);

  const visible =
    phase === "forgotten" ||
    phase === "darkest" ||
    phase === "light" ||
    phase === "echo";

  const showDialogue = phase === "forgotten";
  const block = forgottenFutureDialogue[blockIndex];

  return (
    <>
      <ForgottenFutureFigure
        visible={visible}
        dissolving={phase === "light" || phase === "echo"}
      />

      <div className="pointer-events-none absolute inset-x-6 bottom-[14%] z-20 mx-auto max-w-2xl md:inset-x-auto md:left-[8%] md:right-[40%] md:bottom-[17%] md:mx-0">
        <AnimatePresence mode="wait">
          {showDialogue && (
            <motion.blockquote
              key={block.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 1.3, ease: "easeOut" }}
              className="space-y-3 text-left text-lg leading-relaxed text-white/75 drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)] md:text-2xl"
            >
              {block.lines.map((line) => (
                <p key={line} className="text-balance">
                  {line}
                </p>
              ))}
            </motion.blockquote>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
