/**
 * Zero-asset procedural Web Audio API soundscape.
 * Generates a subtle deep architectural sub-hum and faint crystalline UI chimes.
 * Strictly OFF by default — starts only after explicit user interaction.
 */
class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private enabled = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Subtle low-pass filter so the drone feels warm & cavernous, never harsh
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 185;
      filter.Q.value = 0.8;
      filter.connect(master);

      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = 55; // A1 sub

      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.value = 82.41; // E2 fifth

      const g1 = ctx.createGain();
      g1.gain.value = 0.08;
      const g2 = ctx.createGain();
      g2.gain.value = 0.025;

      osc1.connect(g1).connect(filter);
      osc2.connect(g2).connect(filter);

      osc1.start();
      osc2.start();

      this.ctx = ctx;
      this.masterGain = master;
      this.droneOsc1 = osc1;
      this.droneOsc2 = osc2;
      return ctx;
    } catch {
      return null;
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    const ctx = next ? this.ensureContext() : this.ctx;
    if (!ctx || !this.masterGain) return;

    if (next && ctx.state === "suspended") {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(next ? 0.28 : 0.0001, now, 0.28);

    if (next) {
      this.playChime(523.25, 0.08);
    }
  }

  public playChime(freq = 440, volume = 0.045): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.32);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

      osc.connect(gain).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.48);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  public dispose(): void {
    try {
      this.droneOsc1?.stop();
      this.droneOsc2?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore cleanup errors
    }
    this.ctx = null;
    this.masterGain = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
  }
}

export const proceduralAudio = new ProceduralAudioEngine();
