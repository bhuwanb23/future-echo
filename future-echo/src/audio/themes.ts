export function startSceneTheme(
  scene: string,
  context: AudioContext,
  destination: AudioNode,
  volume: number,
): () => void {
  const oscillators: OscillatorNode[] = [];
  const gains: GainNode[] = [];
  const intervals: number[] = [];

  const makeOsc = (frequency: number, type: OscillatorType, gainValue: number, detune = 0) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.detune.value = detune;
    gain.gain.value = gainValue * volume;
    oscillator.connect(gain);
    gain.connect(destination);
    oscillator.start();
    oscillators.push(oscillator);
    gains.push(gain);
  };

  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;
  filter.connect(destination);

  const connectFiltered = (frequency: number, type: OscillatorType, gainValue: number) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.value = gainValue * volume;
    oscillator.connect(gain);
    gain.connect(filter);
    oscillator.start();
    oscillators.push(oscillator);
    gains.push(gain);
  };

  switch (scene) {
    case "observatory":
      makeOsc(55, "sine", 0.12);
      makeOsc(82.41, "sine", 0.06);
      connectFiltered(440, "sine", 0.015);
      break;
    case "reflection":
      makeOsc(220, "triangle", 0.08);
      makeOsc(330, "sine", 0.04);
      break;
    case "fracture":
      makeOsc(40, "sawtooth", 0.14);
      makeOsc(60, "square", 0.05);
      break;
    case "letter":
      {
        const playMotif = () => {
          const now = context.currentTime;
          [329.63, 392, 493.88].forEach((freq, index) => {
            const osc = context.createOscillator();
            const gain = context.createGain();
            osc.type = "sine";
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.0001, now + index * 0.45);
            gain.gain.exponentialRampToValueAtTime(0.06 * volume, now + index * 0.45 + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.45 + 0.4);
            osc.connect(gain);
            gain.connect(destination);
            osc.start(now + index * 0.45);
            osc.stop(now + index * 0.45 + 0.45);
          });
        };
        playMotif();
        intervals.push(window.setInterval(playMotif, 4200));
      }
      break;
    case "finale":
      makeOsc(110, "sine", 0.09);
      makeOsc(329.63, "sine", 0.05);
      connectFiltered(660, "sine", 0.02);
      break;
    case "promise":
      makeOsc(261.63, "triangle", 0.08);
      makeOsc(392, "sine", 0.04);
      break;
    default:
      break;
  }

  return () => {
    intervals.forEach((interval) => window.clearInterval(interval));
    oscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // Already stopped.
      }
    });
    gains.forEach((gain) => gain.disconnect());
    filter.disconnect();
  };
}