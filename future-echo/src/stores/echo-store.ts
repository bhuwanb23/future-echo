import { create } from "zustand";
import type { DialogueNode } from "@/types/dialogue";

export type EchoRuntimeState =
  | "ARRIVAL"
  | "GREETING"
  | "RECOGNITION"
  | "REFLECTION"
  | "TRUTH"
  | "INVITATION"
  | "LETTER_TRANSITION";

interface EchoState {
  runtimeState: EchoRuntimeState;
  dialogue: DialogueNode[];
  currentIndex: number;
  setDialogue: (dialogue: DialogueNode[]) => void;
  setRuntimeState: (state: EchoRuntimeState) => void;
  advance: () => void;
  setCurrentIndex: (index: number) => void;
  reset: () => void;
}

export const useEchoStore = create<EchoState>((set, get) => ({
  runtimeState: "ARRIVAL",
  dialogue: [],
  currentIndex: 0,
  setDialogue: (dialogue) => set({ dialogue, currentIndex: 0 }),
  setRuntimeState: (runtimeState) => set({ runtimeState }),
  advance: () => {
    const { currentIndex, dialogue } = get();
    if (currentIndex < dialogue.length - 1) {
      set({ currentIndex: currentIndex + 1 });
    }
  },
  setCurrentIndex: (currentIndex) => set({ currentIndex }),
  reset: () =>
    set({
      runtimeState: "ARRIVAL",
      dialogue: [],
      currentIndex: 0,
    }),
}));