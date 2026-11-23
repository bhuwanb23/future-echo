import { create } from "zustand";

interface ExperienceState {
  currentScene: string;
  setScene: (scene: string) => void;
}

export const useExperienceStore =
  create<ExperienceState>((set) => ({
    currentScene: "opening",
    setScene: (scene) =>
      set({ currentScene: scene }),
  }));
