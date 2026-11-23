import type { UserProfile } from "@/types/experience";
import type { ConstellationNode } from "@/types/constellation";

export function createConstellation(profile: UserProfile): ConstellationNode[] {
  return [
    { id: "dream", label: profile.dream, x: 0, y: -150, type: "dream" },
    { id: "fear", label: profile.fear, x: -150, y: 0, type: "fear" },
    { id: "habit", label: profile.habit, x: 150, y: 0, type: "habit" },
    { id: "path", label: profile.path, x: 0, y: 150, type: "path" },
  ];
}
