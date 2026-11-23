import type { UserProfile } from "@/types/experience";

export interface ConstellationNode {
  id: string;
  label: string;
  type: "dream" | "fear" | "habit" | "path" | "age";
}

export interface ConstellationSeed {
  dream: string;
  fear: string;
  habit: string;
  path: string;
  ageBracket: string;
  nodes: ConstellationNode[];
}

export function buildConstellationSeed(profile: UserProfile): ConstellationSeed {
  return {
    dream: profile.dream,
    fear: profile.fear,
    habit: profile.habit,
    path: profile.path,
    ageBracket: profile.ageBracket,
    nodes: [
      { id: "dream", label: profile.dream, type: "dream" },
      { id: "fear", label: profile.fear, type: "fear" },
      { id: "habit", label: profile.habit, type: "habit" },
      { id: "path", label: profile.path, type: "path" },
      { id: "age", label: profile.ageBracket, type: "age" },
    ],
  };
}
