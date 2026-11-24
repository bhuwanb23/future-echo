export type DialogueStage =
  | "memory"
  | "recognition"
  | "perspective"
  | "truth"
  | "invitation";

export interface DialogueNode {
  id: string;
  stage: DialogueStage;
  text: string;
}

export interface LetterContext {
  archetype: string | null;
  fear: string | null;
  stage: string | null;
  future: string | null;
  dream: string | null;
}