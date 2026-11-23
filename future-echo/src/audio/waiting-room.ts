type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * A deliberately small procedural ambience. No audio assets are required, and
 * the whole layer can disappear into silence without leaving a gap.
 */
export class WaitingRoomAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private noiseSource: AudioBufferSourceNode | null = null;
  private duckTimer: number | null = null;
  private duckTimeout: number | null = null;
  private attenuation = 1;
  private muted = false;
  private started = false;

  async start() {
    if (typeof window === "undefined") return;

    if (!this.context) {
      this.build();
    }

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
      this.master.gain.exponentialRampToValueAtTime(
        this.targetLevel(),
        now + 3.2,
      );
      this.started = true;
      this.scheduleSilence();
    }
  }

  setAttenuation(brightness: number) {
    this.attenuation = Math.min(1, Math.max(0.12, brightness));
    this.applyLevel(1.6);
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    this.applyLevel(0.8);
  }

  stop() {
    this.clearTimers();

    if (!this.context) return;

    const context = this.context;
    const now = context.currentTime;

    if (this.master) {
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.3);
    }

    this.oscillators.forEach((oscillator) => {
      try {
        oscillator.stop(now + 0.8);
      } catch {
        // The oscillator may already have been stopped.
      }
    });

    if (this.noiseSource) {
      try {
        this.noiseSource.stop(now + 0.8);
      } catch {
        // The source may already have been stopped.
      }
    }

    this.started = false;
    this.context = null;
    this.master = null;
    this.oscillators = [];
    this.noiseSource = null;

    window.setTimeout(() => {
      void context.close().catch(() => undefined);
    }, 900);
  }

  private build() {
    const AudioContextConstructor =
      window.AudioContext ||
      (window as AudioWindow).webkitAudioContext;

    if (!AudioContextConstructor) return;

    const context = new AudioContextConstructor();
    const master = context.createGain();
    master.gain.value = 0.0001;
    master.connect(context.destination);

    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.4;
    filter.connect(master);

    const droneBus = context.createGain();
    droneBus.gain.value = 0.11;
    droneBus.connect(filter);

    const frequencies = [55, 82.5];
    frequencies.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.42 : 0.16;

      oscillator.connect(gain);
      gain.connect(droneBus);
      oscillator.start();
      this.oscillators.push(oscillator);
    });

    const noiseBuffer = context.createBuffer(
      1,
      context.sampleRate * 2,
      context.sampleRate,
    );
    const noise = noiseBuffer.getChannelData(0);

    for (let index = 0; index < noise.length; index += 1) {
      noise[index] = Math.random() * 2 - 1;
    }

    const noiseSource = context.createBufferSource();
    const noiseGain = context.createGain();
    const noiseFilter = context.createBiquadFilter();

    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;
    noiseGain.gain.value = 0.018;
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = 240;

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noiseSource.start();

    this.context = context;
    this.master = master;
    this.noiseSource = noiseSource;
  }

  private targetLevel() {
    return this.muted ? 0.0001 : 0.034 * this.attenuation;
  }

  private applyLevel(duration: number) {
    if (!this.context || !this.master) return;

    const now = this.context.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(this.targetLevel(), now, duration / 3);
  }

  private scheduleSilence() {
    this.clearTimers();

    this.duckTimer = window.setInterval(() => {
      if (!this.context || !this.master || this.muted) return;

      const now = this.context.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.8);

      this.duckTimeout = window.setTimeout(() => {
        if (!this.context || !this.master) return;
        this.applyLevel(2.2);
      }, 2600);
    }, 11500);
  }

  private clearTimers() {
    if (this.duckTimer !== null) {
      window.clearInterval(this.duckTimer);
      this.duckTimer = null;
    }

    if (this.duckTimeout !== null) {
      window.clearTimeout(this.duckTimeout);
      this.duckTimeout = null;
    }
  }
}

export const waitingRoomAudio = new WaitingRoomAudio();
