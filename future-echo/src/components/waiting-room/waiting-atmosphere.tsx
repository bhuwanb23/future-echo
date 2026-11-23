"use client";

import { useMemo, type CSSProperties } from "react";
import type { SilenceState } from "@/modules/future/silence-engine";
import type { WaitingPhase } from "@/types/waiting";

interface WaitingAtmosphereProps {
  accent: string;
  phase: WaitingPhase;
  silence: SilenceState;
}

const MAX_STARS = 56;

const stars = Array.from({ length: MAX_STARS }, (_, index) => ({
  id: index,
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 88,
  size: index % 5 === 0 ? 2 : 1,
  opacity: 0.18 + (index % 6) * 0.055,
  duration: 8 + (index % 7),
  delay: (index % 11) * 0.6,
}));

export function WaitingAtmosphere({
  accent,
  phase,
  silence,
}: WaitingAtmosphereProps) {
  const visibleStars = useMemo(
    () =>
      stars.slice(
        0,
        Math.max(12, Math.round(MAX_STARS * silence.particleDensity)),
      ),
    [silence.particleDensity],
  );

  const isDarkest = phase === "darkest";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        filter: `brightness(${silence.brightness})`,
        transition: "filter 2.8s ease, opacity 2.8s ease",
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,#222c40_0%,#111827_44%,#080b12_100%)]" />

      <div
        className="absolute inset-x-0 top-0 h-[62%] opacity-40"
        style={{
          background: `radial-gradient(ellipse at 50% 80%, ${accent}14 0%, transparent 62%)`,
        }}
      />

      {visibleStars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            "--star-opacity": star.opacity,
            animation: `waiting-flicker ${
              star.duration / Math.max(silence.motionMultiplier, 0.2)
            }s ease-in-out ${star.delay}s infinite`,
          } as CSSProperties}
        />
      ))}

      <div className="absolute inset-x-0 top-[58%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(to_bottom,transparent,rgba(15,20,31,0.82)_55%,#080b12)]" />

      <div
        className="absolute inset-x-0 bottom-0 h-[42%] opacity-50"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, ${accent}0d 0%, transparent 68%)`,
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,4,8,0.46)_100%)]" />

      {isDarkest && (
        <div className="absolute inset-0 bg-[#020307]/55 transition-opacity duration-[2500ms]" />
      )}
    </div>
  );
}
