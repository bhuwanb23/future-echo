export type Archetype =
  | "dreamer"
  | "builder"
  | "creator"
  | "explorer"
  | "seeker"
  | "caregiver"
  | "rebuilder";

export type FearType =
  | "failure"
  | "regret"
  | "rejection"
  | "uncertainty"
  | "mediocrity"
  | "wasted-potential";

export type BecomingStage =
  | "awakening"
  | "exploration"
  | "commitment"
  | "becoming"
  | "stewardship";

export interface IdentityResult {
  archetype: Archetype;
  fearType: FearType;
  becomingStage: BecomingStage;
}
