"use client";

import { motion } from "framer-motion";

interface ForgottenFutureProps {
  dissolving: boolean;
  visible: boolean;
}

export function ForgottenFuture({
  dissolving,
  visible,
}: ForgottenFutureProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={
        !visible
          ? { opacity: 0, y: 10, filter: "blur(2px)" }
          : dissolving
            ? { opacity: 0, y: -34, filter: "blur(9px)" }
            : {
                opacity: [0, 0.13, 0.38],
                y: [10, 0, -4],
                filter: "blur(1.5px)",
              }
      }
      transition={
        dissolving
          ? { delay: 0.7, duration: 4.4, ease: "easeInOut" }
          : { duration: 14, times: [0, 0.14, 1], ease: "easeOut" }
      }
      className="pointer-events-none absolute right-[2%] bottom-[18%] z-[6] h-[42vh] max-h-[500px] min-h-[280px] md:right-[13%] md:h-[52vh]"
    >
      <div className="absolute inset-x-0 bottom-0 h-16 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.55),transparent_70%)] blur-md" />

      <svg
        viewBox="0 0 200 400"
        role="presentation"
        className="h-full w-auto"
        fill="none"
      >
        <defs>
          <linearGradient id="forgotten-figure" x1="100" y1="20" x2="100" y2="390">
            <stop offset="0" stopColor="#C4CDD9" stopOpacity="1" />
            <stop offset="0.52" stopColor="#8994A6" stopOpacity="0.72" />
            <stop offset="0.84" stopColor="#3B4350" stopOpacity="0.28" />
            <stop offset="1" stopColor="#0B0F18" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx="100" cy="58" rx="25" ry="31" fill="url(#forgotten-figure)" />
        <path
          d="M91 84 L109 84 L112 106 L88 106 Z"
          fill="url(#forgotten-figure)"
        />
        <path
          d="M100 94 C83 94 71 105 67 126 L60 176 L66 270 L74 320 L126 320 L134 270 L140 176 L133 126 C129 105 117 94 100 94 Z"
          fill="url(#forgotten-figure)"
        />
        <path
          d="M82 318 L97 318 L94 392 L78 392 Z"
          fill="url(#forgotten-figure)"
        />
        <path
          d="M103 318 L118 318 L122 392 L106 392 Z"
          fill="url(#forgotten-figure)"
        />
      </svg>
    </motion.div>
  );
}
