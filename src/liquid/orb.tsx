/** A voice for an assistant: a drop of metal that rests, listens, thinks and speaks. */
import { useEffect, useRef, type HTMLAttributes } from 'react';
import { clamp01, CSS_METAL, TAU } from './components';
import { disc, Metal, mix, solid, stepAll, useOnce } from './parts';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidBody } from './surface';
import type { LiquidMaterialProp } from './useLiquidSurface';

export interface LiquidOrbProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What the assistant is doing. */
  state?: 'idle' | 'listening' | 'thinking' | 'speaking';
  /** How loud the sound is now, 0..1: a number, or a ref that is read on every frame, as `useLiquidLevel` gives. Left out, it keeps a rhythm of its own. */
  level?: number | { readonly current: number };
  /** Width and height, CSS px. */
  size?: number;
  /** Accessible name. The state is said after it. */
  label?: string;
  material?: LiquidMaterialProp;
}

const LOBES = 7;
/** How the drop holds itself in each state: its size, how far its lobes stand out, and its satellites. */
const POSE = { idle: [1, 0.1, 0], listening: [0.94, 0.5, 0], thinking: [0.8, 0.06, 1], speaking: [0.86, 0.8, 0] } as const;

/**
 * A drop of metal for voice and AI apps. Listening, a ring of metal comes in from outside and the rim of the drop
 * trembles with what it hears. Thinking, three beads circle it. Speaking, it swells with every sound and rings leave it.
 */
export function LiquidOrb({ state = 'idle', level, size = 160, label = 'Assistant', material, style, ...rest }: LiquidOrbProps) {
  const p = useOnce(() => ({ t: 0, spin: 0, ring: 0, heard: new Spring(0, 340, 28), core: new Spring(1, 120, 14), reach: new Spring(0.1, 110, 13), moons: new Spring(0, 90, 12), rings: new Spring(0, 140, 17), out: 1 }));
  return (
    <div {...rest} role="img" aria-label={`${label}: ${state}`} style={{ position: 'relative', width: size, height: size, flex: 'none', ...style }}>
      <Metal material={material} flowing={state !== 'idle'} still={{ inset: '22%', borderRadius: '50%', background: CSS_METAL }}
        step={(dt, s) => {
          const still = prefersReducedMotion(), c = s.width / 2, R = size * 0.25;
          if (!still) p.t += dt;
          const t = p.t, given = typeof level === 'number' ? level : level?.current;
          // With no sound given it keeps a rhythm of its own: even for listening, in phrases for speaking.
          const own = state === 'speaking' ? 0.42 + 0.36 * Math.sin(t * 7.3) * Math.sin(t * 2.1) + 0.2 * Math.sin(t * 13.7) : 0.24 + 0.14 * Math.sin(t * 3.1);
          const [core, reach, moons] = POSE[state], live = state === 'listening' || state === 'speaking';
          p.heard.target = live ? clamp01(given ?? own) : 0;
          p.core.target = core; p.reach.target = reach; p.moons.target = moons; p.rings.target = live ? 1 : 0;
          if (live) p.out = state === 'speaking' ? 1 : -1;
          stepAll(dt, [p.heard, p.core, p.reach, p.moons, p.rings], 0.002);
          const loud = clamp01(p.heard.value), far = Math.max(0, p.reach.value);
          // Speaking, the whole drop swells with the sound. Listening, only its rim answers.
          const bodies: LiquidBody[] = [disc(c, c, R * p.core.value * (1 + 0.03 * Math.sin(t * 1.3) + loud * (p.out > 0 ? 0.2 : 0.06)))];
          for (let i = 0; i < LOBES; i++) {
            const a = (i / LOBES) * TAU + t * 0.3, wave = 0.5 + 0.5 * Math.sin(t * (2.3 + i * 0.37) + i * 1.9);
            const at = R * (0.3 + far * (0.3 + 0.55 * loud * wave));
            bodies.push(disc(c + Math.cos(a) * at, c + Math.sin(a) * at, R * (0.5 - 0.18 * far + 0.1 * loud * wave)));
          }
          // Thinking: three beads leave the drop and circle it.
          const m = clamp01(p.moons.value);
          if (!still) p.spin += dt * (1.2 + 1.6 * m);
          if (m > 0.02) for (let i = 0; i < 3; i++) {
            const a = p.spin + (i / 3) * TAU, at = mix(R * 0.5, R * (1.52 + 0.1 * Math.sin(t * 1.7 + i * 2.1)), m);
            bodies.push(disc(c + Math.cos(a) * at, c + Math.sin(a) * at, R * 0.17 * m));
          }
          // A ring comes in while it listens and goes out while it speaks, thicker for louder sound.
          if (!still) p.ring = (p.ring + dt * (0.55 + 0.9 * loud)) % 1;
          const gone = p.out > 0 ? p.ring : 1 - p.ring, thick = size * 0.036 * Math.sin(Math.PI * p.ring) * (0.25 + 0.75 * loud) * clamp01(p.rings.value);
          s.shape.arc = thick > 0.3 ? { radius: mix(R * 0.95, R * 1.85, gone), thickness: thick, start: 0, sweep: TAU } : null;
          solid(s, bodies, R * 0.6, R * 0.5, size * 0.95);
          return !still;
        }} />
    </div>
  );
}

/** How loud a stream of sound is now, 0..1, as a ref for `level` of `LiquidOrb`. It listens for as long as it is given a stream: a microphone, or the voice that answers. */
export function useLiquidLevel(stream: MediaStream | null): { readonly current: number } {
  const level = useRef(0);
  useEffect(() => {
    if (!stream) return;
    const audio = new AudioContext(), ear = audio.createAnalyser(), source = audio.createMediaStreamSource(stream);
    ear.fftSize = 256;
    source.connect(ear);
    const wave = new Uint8Array(ear.fftSize);
    let raf = 0;
    const read = () => {
      ear.getByteTimeDomainData(wave);
      let sum = 0;
      for (const v of wave) sum += (v - 128) ** 2;
      // A voice at an arm's length comes to about 1.
      level.current = Math.min(1, Math.sqrt(sum / wave.length) / 40);
      raf = requestAnimationFrame(read);
    };
    read();
    return () => { cancelAnimationFrame(raf); source.disconnect(); void audio.close(); level.current = 0; };
  }, [stream]);
  return level;
}
