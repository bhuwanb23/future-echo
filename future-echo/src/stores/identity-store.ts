import { create } from "zustand";
import type { Archetype, FearType, BecomingStage } from "@/types/identity";

interface IdentityState {
  archetype: Archetype | null;
  fearType: FearType | null;
  becomingStage: BecomingStage | null;

  setIdentity: (
    archetype: Archetype,
    fearType: FearType,
    becomingStage: BecomingStage,
  ) => void;
}

export const useIdentityStore = create<IdentityState>((set) => ({
  archetype: null,
  fearType: null,
  becomingStage: null,

  setIdentity: (archetype, fearType, becomingStage) =>
    set({ archetype, fearType, becomingStage }),
}));
