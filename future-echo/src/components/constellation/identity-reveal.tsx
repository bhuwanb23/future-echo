import { motion } from "framer-motion";
import type { IdentityResult } from "@/types/identity";

interface IdentityRevealProps {
  identity: IdentityResult;
}

const stageSummary: Record<IdentityResult["becomingStage"], string> = {
  awakening: "You are beginning to see what has been calling you.",
  exploration: "You are standing between possibility and commitment.",
  commitment: "You are learning to build what you once only imagined.",
  becoming: "You are becoming the person your future requires.",
  stewardship: "You are learning to carry what you have built.",
};

export function IdentityReveal({ identity }: IdentityRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.6, duration: 0.8 }}
      className="mx-auto mt-10 max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur"
    >
      <p className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-100/70">
        Archetype
      </p>
      <h2 className="mb-6 text-3xl font-semibold capitalize md:text-4xl">
        {identity.archetype}
      </h2>

      <p className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-100/70">
        Fear
      </p>
      <p className="mb-6 text-lg capitalize text-white/80">
        {identity.fearType.replace("-", " ")}
      </p>

      <p className="text-xl leading-relaxed text-white/90">
        {stageSummary[identity.becomingStage]}
      </p>
    </motion.div>
  );
}
