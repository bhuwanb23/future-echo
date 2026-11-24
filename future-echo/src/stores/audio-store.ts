import { create } from "zustand";

interface AudioState {
  volume: number;
  muted: boolean;
  currentTrack: string | null;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setCurrentTrack: (track: string | null) => void;
}

const STORAGE_KEY = "future-echo-audio";

function readStored() {
  if (typeof window === "undefined") return { volume: 0.45, muted: false };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { volume: 0.45, muted: false };
    const parsed = JSON.parse(raw) as { volume?: number; muted?: boolean };
    return {
      volume: typeof parsed.volume === "number" ? parsed.volume : 0.45,
      muted: Boolean(parsed.muted),
    };
  } catch {
    return { volume: 0.45, muted: false };
  }
}

function persist(volume: number, muted: boolean) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ volume, muted }));
}

export const useAudioStore = create<AudioState>((set, get) => {
  const stored = readStored();
  return {
    volume: stored.volume,
    muted: stored.muted,
    currentTrack: null,
    setVolume: (volume) => {
      const next = Math.max(0, Math.min(1, volume));
      persist(next, get().muted);
      set({ volume: next });
    },
    setMuted: (muted) => {
      persist(get().volume, muted);
      set({ muted });
    },
    setCurrentTrack: (currentTrack) => set({ currentTrack }),
  };
});