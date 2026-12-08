let audioCtx: AudioContext | null = null;

function getAudioCtx(muted: boolean): AudioContext | null {
  if (muted) return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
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

function playTone(
  muted: boolean,
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.12,
  delay = 0
) {
  const ctx = getAudioCtx(muted);
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      ctx.currentTime + delay + duration
    );
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration);
  } catch {
    // Abaikan jika browser memblokir audio sebelum interaksi user
  }
}

export function playPop(muted: boolean) {
  playTone(muted, 520, 0.08, 'sine', 0.1);
}

export function playError(muted: boolean) {
  playTone(muted, 260, 0.14, 'triangle', 0.12, 0);
  playTone(muted, 210, 0.18, 'triangle', 0.12, 0.12);
}

export function playSuccess(muted: boolean) {
  playTone(muted, 523.25, 0.12, 'sine', 0.12, 0);
  playTone(muted, 659.25, 0.12, 'sine', 0.12, 0.1);
  playTone(muted, 783.99, 0.22, 'sine', 0.14, 0.2);
}

export function playBadgeSound(muted: boolean) {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => playTone(muted, n, 0.18, 'triangle', 0.14, i * 0.09));
}

export function launchConfetti() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colors = ['#10b981', '#f59e0b', '#0ea5e9', '#ec4899', '#6366f1'];
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDuration = `${2.1 + Math.random() * 1.8}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 4200);
  }
}
