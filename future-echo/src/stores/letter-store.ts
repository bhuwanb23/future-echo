import { create } from "zustand";
import type { LetterContext } from "@/types/dialogue";

interface LetterState {
  letterContext: LetterContext | null;
  setLetterContext: (context: LetterContext) => void;
  reset: () => void;
}

export const useLetterStore = create<LetterState>((set) => ({
  letterContext: null,
  setLetterContext: (letterContext) => set({ letterContext }),
  reset: () => set({ letterContext: null }),
}));