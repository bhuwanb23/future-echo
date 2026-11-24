import { audioManager } from "./audio-singleton";

export function playUiTone(frequency: number, duration = 0.08, volume = 0.04) {
  if (audioManager.isMuted()) return;
  const context = (audioManager as unknown as { context?: AudioContext | null }).context;
  if (!context) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(volume * audioManager.getVolume(), context.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration + 0.02);
}

export const uiSounds = {
  hover: () => playUiTone(660, 0.05, 0.025),
  select: () => playUiTone(523.25, 0.09, 0.035),
  futureChosen: () => playUiTone(784, 0.14, 0.05),
  letterOpen: () => playUiTone(392, 0.12, 0.04),
  promiseComplete: () => playUiTone(880, 0.18, 0.06),
  capsuleLaunch: () => playUiTone(440, 0.2, 0.05),
};