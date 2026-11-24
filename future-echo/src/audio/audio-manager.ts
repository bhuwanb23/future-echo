import { startSceneTheme } from "./themes";

type Cleanup = () => void;

export class AudioManager {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private cleanup: Cleanup | null = null;
  private currentScene: string | null = null;
  private volume = 0.45;
  private muted = false;

  constructor() {
    const stored = readStoredAudio();
    this.volume = stored.volume;
    this.muted = stored.muted;
  }

  private async ensureContext() {
    if (this.context) return;
    if (typeof window === "undefined") return;
    const AudioContextConstructor = window.AudioContext;
    if (!AudioContextConstructor) return;
    this.context = new AudioContextConstructor();
    this.master = this.context.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    this.master.connect(this.context.destination);
  }

  async playScene(scene: string) {
    if (scene === this.currentScene) return;
    await this.ensureContext();
    if (!this.context || !this.master) return;

    if (this.context.state === "suspended") {
      try {
        await this.context.resume();
      } catch {
        return;
      }
    }

    if (this.cleanup) {
      this.cleanup();
      this.cleanup = null;
    }

    this.currentScene = scene;

    if (scene === "waiting-room" || scene === "echo") {
      // These scenes own their procedural audio.
      return;
    }

    const cleanup = startSceneTheme(scene, this.context, this.master, this.muted ? 0 : this.volume);
    this.cleanup = cleanup;
  }

  stop() {
    if (this.cleanup) {
      this.cleanup();
      this.cleanup = null;
    }
    this.currentScene = null;
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.master && !this.muted) {
      this.master.gain.setTargetAtTime(this.volume, this.context?.currentTime ?? 0, 0.1);
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master) {
      const value = muted ? 0 : this.volume;
      this.master.gain.setTargetAtTime(value, this.context?.currentTime ?? 0, 0.1);
    }
  }

  getVolume() {
    return this.volume;
  }

  isMuted() {
    return this.muted;
  }
}

function readStoredAudio() {
  if (typeof window === "undefined") return { volume: 0.45, muted: false };
  try {
    const raw = window.localStorage.getItem("future-echo-audio");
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
