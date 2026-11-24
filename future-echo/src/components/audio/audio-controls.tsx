"use client";

import { useEffect, useState } from "react";
import { useAudioStore } from "@/stores/audio-store";
import { audioManager } from "@/audio/audio-singleton";

export function AudioControls() {
  const volume = useAudioStore((state) => state.volume);
  const muted = useAudioStore((state) => state.muted);
  const setVolume = useAudioStore((state) => state.setVolume);
  const setMuted = useAudioStore((state) => state.setMuted);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    audioManager.setVolume(volume);
    audioManager.setMuted(muted);
  }, [volume, muted]);

  return (
    <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2">
      <button
        type="button"
        onClick={() => setMuted(!muted)}
        className="rounded-full border border-white/15 bg-black/30 px-3 py-2 text-[9px] tracking-[0.2em] text-white/60 uppercase backdrop-blur transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD166]"
        aria-pressed={muted}
        aria-label={muted ? "Unmute audio" : "Mute audio"}
      >
        {muted ? "Audio off" : "Audio on"}
      </button>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="rounded-full border border-white/15 bg-black/30 px-3 py-2 text-[9px] tracking-[0.2em] text-white/60 uppercase backdrop-blur transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD166]"
        aria-expanded={open}
        aria-controls="audio-volume-control"
      >
        Volume
      </button>
      {open && (
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          className="h-2 w-28 accent-[#FFD166]"
          aria-label="Audio volume"
          id="audio-volume-control"
        />
      )}
    </div>
  );
}