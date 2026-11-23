import { motion } from "framer-motion";

interface ConstellationNodeProps {
  label: string;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: number;
}

export function ConstellationNode({
  label,
  x,
  y,
  color,
  size,
  delay,
}: ConstellationNodeProps) {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
    >
      <div
        className="rounded-full"
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          boxShadow: `0 0 28px ${color}`,
        }}
      />
      <p className="mt-3 max-w-28 text-center text-xs leading-tight text-white/70">
        {label.length > 42 ? `${label.slice(0, 42)}...` : label}
      </p>
    </motion.div>
  );
}
