import confetti from 'canvas-confetti';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function playFeedbackSound(
  kind: 'correct' | 'wrong' | 'complete' | 'tap' | 'reward' | 'streak',
  enabled: boolean,
) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const tone = (
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainLevel = 0.08,
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  // Cheerful wolf-mascot upward chirp glide
  const chirp = (
    fromFreq: number,
    toFreq: number,
    startOffset: number,
    duration: number,
    gainLevel = 0.09,
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(fromFreq, now + startOffset);
    osc.frequency.exponentialRampToValueAtTime(toFreq, now + startOffset + duration * 0.72);
    osc.frequency.exponentialRampToValueAtTime(toFreq * 0.92, now + startOffset + duration);
    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.03);
  };

  if (kind === 'correct') {
    tone(523.25, 0, 0.14, 'triangle', 0.08);
    tone(659.25, 0.08, 0.22, 'triangle', 0.09);
  } else if (kind === 'wrong') {
    tone(220, 0, 0.16, 'sine', 0.07);
    tone(174.61, 0.1, 0.22, 'sine', 0.06);
  } else if (kind === 'complete') {
    tone(523.25, 0, 0.14, 'triangle', 0.08);
    tone(659.25, 0.09, 0.14, 'triangle', 0.08);
    tone(783.99, 0.18, 0.18, 'triangle', 0.09);
    tone(1046.5, 0.28, 0.36, 'triangle', 0.1);
  } else if (kind === 'streak') {
    // Happy mascot chirp + ascending golden fanfare + sparkle
    chirp(420, 860, 0, 0.13, 0.095);
    chirp(540, 1080, 0.11, 0.14, 0.085);
    tone(523.25, 0.18, 0.18, 'triangle', 0.09);
    tone(659.25, 0.26, 0.18, 'triangle', 0.09);
    tone(783.99, 0.34, 0.22, 'triangle', 0.1);
    tone(1046.5, 0.42, 0.38, 'triangle', 0.11);
    tone(1318.5, 0.5, 0.42, 'sine', 0.07);
  } else if (kind === 'reward') {
    tone(659.25, 0, 0.1, 'triangle', 0.07);
    tone(880, 0.07, 0.2, 'triangle', 0.08);
  } else {
    tone(440, 0, 0.05, 'sine', 0.03);
  }
}

export function fireStreakConfettiExplosion() {
  const colors = ['#FF9600', '#FFC800', '#58CC02', '#1CB0F6', '#FF4B4B', '#7B5CFF'];
  try {
    // Center radiant starburst
    void confetti({
      particleCount: 110,
      spread: 90,
      startVelocity: 42,
      origin: {x: 0.5, y: 0.52},
      colors,
      scalar: 1.08,
    });
    // Left cannon
    window.setTimeout(() => {
      void confetti({
        particleCount: 65,
        angle: 60,
        spread: 62,
        startVelocity: 48,
        origin: {x: 0.05, y: 0.72},
        colors,
      });
    }, 120);
    // Right cannon
    window.setTimeout(() => {
      void confetti({
        particleCount: 65,
        angle: 120,
        spread: 62,
        startVelocity: 48,
        origin: {x: 0.95, y: 0.72},
        colors,
      });
    }, 220);
    // Golden sparkle shower
    window.setTimeout(() => {
      void confetti({
        particleCount: 45,
        spread: 110,
        gravity: 0.75,
        ticks: 220,
        origin: {x: 0.5, y: 0.25},
        colors: ['#FFC800', '#FF9600', '#FFE066', '#FFFFFF'],
        shapes: ['star', 'circle'],
      });
    }, 360);
  } catch {
    // Safe no-op if canvas is unavailable
  }
}

