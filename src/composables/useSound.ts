import { ref } from "vue";

const SOUND_KEY = "devon-sound";

const readInitialEnabled = (): boolean => {
  try {
    const saved = localStorage.getItem(SOUND_KEY);
    if (saved === "off") return false;
    if (saved === "on") return true;
  } catch {
    // ignore storage errors
  }
  return true;
};

const soundEnabled = ref<boolean>(readInitialEnabled());
let audioCtx: AudioContext | null = null;
let lastTickAt = 0;

const getContext = (): AudioContext | null => {
  if (!soundEnabled.value || typeof window === "undefined") return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {
      // Autoplay policies unlock on next direct gesture
    });
  }
  return audioCtx;
};

const playTone = (opts: {
  freq: number;
  endFreq?: number;
  type?: OscillatorType;
  duration: number;
  gain: number;
  delay?: number;
}) => {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + (opts.delay ?? 0);
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = opts.type ?? "sine";
  osc.frequency.setValueAtTime(opts.freq, now);
  if (opts.endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.endFreq), now + opts.duration);
  }

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(3200, now);

  // Smooth attack & exponential release to avoid audible DC pops
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(opts.gain, now + 0.005);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);

  osc.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + opts.duration + 0.01);
};

/** Crisp precision hardware micro-click */
export const playTick = () => {
  const now = performance.now();
  if (now - lastTickAt < 45) return;
  lastTickAt = now;
  playTone({ freq: 880, endFreq: 320, type: "triangle", duration: 0.032, gain: 0.032 });
};

/** Soft resonant pulse for background magnetic ripple */
export const playRipple = () => {
  const now = performance.now();
  if (now - lastTickAt < 90) return;
  lastTickAt = now;
  playTone({ freq: 340, endFreq: 170, type: "sine", duration: 0.14, gain: 0.028 });
};

/** Silky frequency sweep synced with Day/Night circular ripple */
export const playThemeSwitch = (toDark: boolean) => {
  if (toDark) {
    playTone({ freq: 520, endFreq: 210, type: "sine", duration: 0.22, gain: 0.042 });
    playTone({ freq: 780, endFreq: 315, type: "triangle", duration: 0.18, gain: 0.018, delay: 0.02 });
  } else {
    playTone({ freq: 260, endFreq: 620, type: "sine", duration: 0.22, gain: 0.042 });
    playTone({ freq: 520, endFreq: 930, type: "triangle", duration: 0.16, gain: 0.018, delay: 0.03 });
  }
};

/** Harmonic two-note crystal chime for Like spark burst */
export const playLike = () => {
  playTone({ freq: 880, endFreq: 920, type: "sine", duration: 0.14, gain: 0.042 });
  playTone({ freq: 1318.5, endFreq: 1340, type: "sine", duration: 0.22, gain: 0.036, delay: 0.055 });
};

/** Subtle glass ping for Command Palette open */
export const playPaletteOpen = () => {
  playTone({ freq: 660, endFreq: 990, type: "sine", duration: 0.09, gain: 0.03 });
};

export function useSound() {
  const toggleSound = () => {
    soundEnabled.value = !soundEnabled.value;
    try {
      localStorage.setItem(SOUND_KEY, soundEnabled.value ? "on" : "off");
    } catch {
      // ignore storage errors
    }
    if (soundEnabled.value) {
      playLike();
    }
  };

  return {
    soundEnabled,
    toggleSound,
    playTick,
    playRipple,
    playThemeSwitch,
    playLike,
    playPaletteOpen,
  };
}
