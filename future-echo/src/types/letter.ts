import type { FearType } from "@/types/identity";

export interface LetterContext {
  dream: string;
  fear: string;
  fearType?: FearType | null;
  archetype: string;
  becomingStage: string;
  selectedFuture: string;
  path: string;
  habit: string;
}

export interface GeneratedLetter {
  title: string;
  recognition: string;
  identity: string;
  fear: string;
  truth: string;
  turningPoint: string;
  becoming: string;
  gratitude: string;
  closing: string;
  signature: string;
}
