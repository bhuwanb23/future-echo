"use client";

import { useMemo } from "react";

export function Starfield() {
  const stars = useMemo(() => {
    const count = 260;
    return Array.from({ length: count }, (_, index) => {
      const rand = (seed: number) => {
        const value = Math.sin(index * 999 + seed) * 10000;
        return value - Math.floor(value);
      };

      return {
        x: rand(1) * 100,
        y: rand(2) * 100,
        size: rand(3) * 2 + 0.5,
        opacity: rand(4) * 0.65 + 0.25,
        duration: rand(5) * 3 + 2,
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((star, index) => (
        <div
          key={index}
          className="absolute rounded-full bg-cyan-200 animate-pulse"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
