/**
 * Soft, Warm Web Audio Chimes & Sound Effects
 * Synthesizes gentle sine/triangle tones with smooth envelopes to match the neobrutalist lo-fi vibe.
 */

let soundMuted = false;

export const setSoundMuted = (muted: boolean) => {
  soundMuted = muted;
};

export const getSoundMuted = () => soundMuted;

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playSoftTone(freq: number, duration: number, type: OscillatorType = 'sine', peakGain = 0.08) {
  if (soundMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const meowPool =
  typeof window !== 'undefined'
    ? Array.from({ length: 3 }, () => {
        const a = new Audio('/cat_meow_306184.mp3?v=306184');
        a.preload = 'auto';
        a.volume = 0.2;
        return a;
      })
    : [];
let meowIdx = 0;

export const playKeyClickSound = () => {
  // Soft warm wood/marimba tap
  playSoftTone(340, 0.06, 'sine', 0.05);
};

export const playShutterSound = () => {
  // Gentle two-note warm camera chime
  playSoftTone(520, 0.07, 'triangle', 0.05);
  setTimeout(() => playSoftTone(680, 0.09, 'sine', 0.04), 35);
};

export const playBubblePopSound = () => {
  // Soft rising lo-fi pop
  playSoftTone(440, 0.08, 'sine', 0.06);
};

export const playPopSound = playBubblePopSound;

export const playMeowSound = () => {
  if (soundMuted || !meowPool.length) return;
  const audio = meowPool[meowIdx];
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
  meowIdx = (meowIdx + 1) % meowPool.length;
};
