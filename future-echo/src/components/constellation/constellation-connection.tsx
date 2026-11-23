import { motion } from "framer-motion";

interface ConstellationConnectionProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
}

export function ConstellationConnection({
  x1,
  y1,
  x2,
  y2,
  delay,
}: ConstellationConnectionProps) {
  return (
    <motion.line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="rgba(255,255,255,0.24)"
      strokeWidth={1.5}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ delay, duration: 0.8, ease: "easeInOut" }}
    />
  );
}
