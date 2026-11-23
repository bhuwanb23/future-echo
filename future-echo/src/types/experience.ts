export type FutureType =
  | "familiar"
  | "brave"
  | "waiting";

export type Archetype =
  | "dreamer"
  | "builder"
  | "creator"
  | "explorer"
  | "seeker"
  | "caregiver"
  | "rebuilder";

export interface UserProfile {
  dream: string;
  fear: string;
  path: string;
  habit: string;
  ageBracket: string;
}
