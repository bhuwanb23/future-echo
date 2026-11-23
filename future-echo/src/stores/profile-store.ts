import { create } from "zustand";
import { UserProfile } from "@/types/experience";
import type { ConstellationSeed } from "@/modules/identity/constellation-seed";

interface ProfileState {
  profile: UserProfile | null;
  constellationSeed: ConstellationSeed | null;
  setProfile: (profile: UserProfile) => void;
  setDream: (dream: string) => void;
  setFear: (fear: string) => void;
  setPath: (path: string) => void;
  setHabit: (habit: string) => void;
  setAgeBracket: (ageBracket: string) => void;
  setConstellationSeed: (seed: ConstellationSeed | null) => void;
}

const emptyProfile: UserProfile = {
  dream: "",
  fear: "",
  path: "",
  habit: "",
  ageBracket: "",
};

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  constellationSeed: null,
  setProfile: (profile) => set({ profile }),
  setDream: (dream) =>
    set((state) => ({
      profile: { ...(state.profile ?? emptyProfile), dream },
    })),
  setFear: (fear) =>
    set((state) => ({
      profile: { ...(state.profile ?? emptyProfile), fear },
    })),
  setPath: (path) =>
    set((state) => ({
      profile: { ...(state.profile ?? emptyProfile), path },
    })),
  setHabit: (habit) =>
    set((state) => ({
      profile: { ...(state.profile ?? emptyProfile), habit },
    })),
  setAgeBracket: (ageBracket) =>
    set((state) => ({
      profile: { ...(state.profile ?? emptyProfile), ageBracket },
    })),
  setConstellationSeed: (constellationSeed) => set({ constellationSeed }),
}));
