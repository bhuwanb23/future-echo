type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export class EchoAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private started = false;

  setVolume(value: number) {
    if (!this.master || !this.context) return;
    const now = this.context.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(Math.max(0.0001, value), now, 0.25);
  }

  async start() {
    if (typeof window === "undefined") return;
    if (!this.context) this.build();
    if (!this.context || !this.master) return;

    if (this.context.state === "suspended") {
      try {
        await this.context.resume();
      } catch {
        return;
      }
    }

    if (!this.started) {
      const now = this.context.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(0.0001, now);
      this.master.gain.exponentialRampToValueAtTime(0.05, now + 2.6);
      this.started = true;
    }
  }

  stop() {
    if (!this.context) return;
    const context = this.context;
    const now = context.currentTime;
    if (this.master) {
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.4);
    }
    this.oscillators.forEach((oscillator) => {
      try {
        oscillator.stop(now + 0.9);
      } catch {
        // Already stopped.
      }
    });
    this.started = false;
    this.context = null;
    this.master = null;
    this.oscillators = [];
    window.setTimeout(() => {
      void context.close().catch(() => undefined);
    }, 1000);
  }

  private build() {
    const AudioContextConstructor =
      window.AudioContext || (window as AudioWindow).webkitAudioContext;
    if (!AudioContextConstructor) return;

    const context = new AudioContextConstructor();
    const master = context.createGain();
    master.gain.value = 0.0001;
    master.connect(context.destination);

    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;
    filter.Q.value = 0.35;
    filter.connect(master);

    [130.81, 196, 261.63].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.18 : 0.08;
      oscillator.connect(gain);
      gain.connect(filter);
      oscillator.start();
      this.oscillators.push(oscillator);
    });

    this.context = context;
    this.master = master;
  }
}

export const echoAudio = new EchoAudio();