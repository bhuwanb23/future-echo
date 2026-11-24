"use client";

import { useMemo } from "react";
import { useProfileStore } from "@/stores/profile-store";
import { createConstellation } from "@/modules/identity/create-constellation";
import { ConstellationCanvas } from "@/components/constellation/constellation-canvas";

const visualFor = (type: "dream" | "fear" | "habit" | "path") => {
  switch (type) {
    case "dream":
      return { color: "#FFD166", size: 42 };
    case "fear":
      return { color: "#FF7A7A", size: 34 };
    case "habit":
      return { color: "#6EE7FF", size: 34 };
    case "path":
      return { color: "#C084FC", size: 34 };
  }
};

export function SharedConstellation() {
  const profile = useProfileStore((state) => state.profile);

  const nodes = useMemo(() => {
    if (!profile) {
      return [
        { id: "dream", label: "dream", x: 0, y: -90, type: "dream" as const, ...visualFor("dream") },
        { id: "fear", label: "fear", x: -90, y: 0, type: "fear" as const, ...visualFor("fear") },
        { id: "habit", label: "habit", x: 90, y: 0, type: "habit" as const, ...visualFor("habit") },
        { id: "path", label: "path", x: 0, y: 90, type: "path" as const, ...visualFor("path") },
      ];
    }

    return createConstellation(profile).map((node) => ({
      ...node,
      ...visualFor(node.type),
    }));
  }, [profile]);

  return (
    <div className="pointer-events-none mx-auto w-full max-w-md scale-75 opacity-80">
      <ConstellationCanvas nodes={nodes} />
    </div>
  );
}