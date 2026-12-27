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
  /** `drop` is one body of metal that rings and swells. `ferrofluid` is all spikes, which the sound raises. `drops` is a drop with a cloud of smaller ones that sound pulls in and throws off. */
  variant?: 'drop' | 'ferrofluid' | 'drops';
  /** Width and height, CSS px. */
  size?: number;
  /** Accessible name. The state is said after it. */
  label?: string;
  material?: LiquidMaterialProp;
}

const LOBES = 14, SPIKES = 13, DROPS = 9;
/** How the drop holds itself in each state: its size, how far its lobes reach out, its satellites, and how much it rings (as ferrofluid: bristles). */
const POSE = { idle: [1, 0.1, 0, 0], listening: [0.92, 0, 0, 1], thinking: [0.8, 0.06, 1, 0], speaking: [0.86, 0.8, 0, 0] } as const;
/** A number between 0 and 1 that is always the same for the same drop. */
const own = (i: number, salt: number) => { const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453; return v - Math.floor(v); };

/**
 * A drop of metal for voice and AI apps. Listening, its rim rings with the voice in standing waves, and rings of metal come
 * in from outside. Thinking, three beads circle it. Speaking, it swells with every sound and
 * rings leave it. As `ferrofluid` it is all spikes that the sound raises. As `drops`, sound pulls a cloud of small drops into
 * it while it listens and throws them off while it speaks.
 */
export function LiquidOrb({ state = 'idle', level, variant = 'drop', size = 160, label = 'Assistant', material, style, ...rest }: LiquidOrbProps) {
  const p = useOnce(() => ({
    t: 0, spin: 0, ring: 0, was: 0, out: 1,
    heard: new Spring(0, 340, 28), core: new Spring(1, 120, 14), reach: new Spring(0.1, 110, 13), moons: new Spring(0, 90, 12), rings: new Spring(0, 140, 17), bristle: new Spring(0, 120, 15),
    // No two spikes answer alike, so the crown reads as a spectrum and never as one pulse.
    spikes: Array.from({ length: SPIKES }, (_, i) => new Spring(0, 210 + own(i, 1) * 160, 15 + own(i, 2) * 8)),
    drops: Array.from({ length: DROPS }, (_, i) => ({ x: 0, y: 0, vx: 0, vy: 0, a: (i / DROPS) * TAU, set: false })),
  }));
  return (
    <div {...rest} role="img" aria-label={`${label}: ${state}`} style={{ position: 'relative', width: size, height: size, flex: 'none', ...style }}>
      <Metal material={material} flowing={state !== 'idle'} still={{ inset: '22%', borderRadius: '50%', background: CSS_METAL }}
        step={(dt, s) => {
          const still = prefersReducedMotion(), c = s.width / 2, R = size * 0.25;
          if (!still) p.t += dt;
          const t = p.t, given = typeof level === 'number' ? level : level?.current;
          // With no sound given it keeps a rhythm of its own: even for listening, in phrases for speaking.
          const rhythm = state === 'speaking' ? 0.42 + 0.36 * Math.sin(t * 7.3) * Math.sin(t * 2.1) + 0.2 * Math.sin(t * 13.7) : 0.3 + 0.22 * Math.sin(t * 3.1) + 0.14 * Math.sin(t * 7.9);
          const [core, reach, moons, bristle] = POSE[state], live = state === 'listening' || state === 'speaking';
          p.heard.target = live ? clamp01(given ?? rhythm) : 0;
          const ferro = variant === 'ferrofluid';
          p.core.target = ferro ? 0.84 : core; p.reach.target = reach; p.moons.target = ferro ? 0 : moons; p.rings.target = live && !ferro ? 1 : 0;
          p.bristle.target = ferro ? (state === 'idle' ? 0 : 1) : bristle;
          if (live) p.out = state === 'speaking' ? 1 : -1;
          stepAll(dt, [p.heard, p.core, p.reach, p.moons, p.rings, p.bristle], 0.002);
          const loud = clamp01(p.heard.value), rise = Math.max(0, loud - p.was);
          p.was = loud;
          const bodies: LiquidBody[] = [];
          s.shape.strokes = [];
          s.shape.arc = null;

          if (variant === 'drops') {
            // A drop and its cloud. Each small drop is pulled to a place of its own by a spring, pushed off by its
            // neighbours, and thrown by the sound: what it does comes from those three and nothing is drawn by hand.
            const h = Math.min(dt, 0.033);
            bodies.push(disc(c, c, R * (0.74 + 0.05 * Math.sin(t * 1.3) + 0.1 * loud * (state === 'speaking' ? 1 : -0.5))));
            p.drops.forEach((d, i) => {
              if (!d.set) { d.x = c; d.y = c; d.set = true; }
              const turn = state === 'thinking' ? 2.6 : state === 'listening' ? 0.5 + 0.3 * own(i, 3) : state === 'speaking' ? 0.25 : 0.1;
              if (!still) d.a += turn * h;
              // Where it wants to be, as a distance from the middle. Listening, it floats out when it is quiet and sound draws it in.
              // Speaking, it sits in the drop when it is quiet and loud sound holds it out. Thinking, they all circle at one distance.
              const far = state === 'listening' ? R * (1.22 + 0.42 * own(i, 4)) * (1 - 0.92 * loud * (0.55 + 0.45 * own(i, 5)))
                : state === 'speaking' ? R * (0.1 + 1.55 * loud * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (3 + 2.4 * own(i, 6)) + i * 2.4))))
                  : state === 'thinking' ? R * 1.34 : 0;
              const a = state === 'thinking' ? p.spin + (i / DROPS) * TAU : d.a, tx = c + Math.cos(a) * far, ty = c + Math.sin(a) * far;
              let fx = (tx - d.x) * 58, fy = (ty - d.y) * 58;
              for (const o of p.drops) {
                if (o === d) continue;
                // Soft contact: outside the drop they keep apart, so they bead up and never stack.
                const dx = d.x - o.x, dy = d.y - o.y, l = Math.hypot(dx, dy) || 1, room = R * 0.5 - l;
                if (room > 0 && far > R * 0.5) { fx += (dx / l) * room * 70; fy += (dy / l) * room * 70; }
              }
              // A sound that gets louder throws it: outwards while speaking, inwards while listening.
              const kick = rise * R * (state === 'speaking' ? 62 : state === 'listening' ? -34 : 0) * (0.4 + own(i, 7));
              d.vx += (fx - d.vx * 7.5) * h + Math.cos(a) * kick; d.vy += (fy - d.vy * 7.5) * h + Math.sin(a) * kick;
              d.x += d.vx * h; d.y += d.vy * h;
              bodies.push(disc(d.x, d.y, R * (0.19 + 0.1 * own(i, 8))));
            });
            if (!still) p.spin += dt * 2.2;
            solid(s, bodies, R * 0.5, R * 0.42, size * 0.95);
            return !still;
          }

          const far = Math.max(0, p.reach.value), up = clamp01(p.bristle.value), hum = ferro ? 0 : up;
          // Speaking, the whole drop swells with the sound. Listening, it holds its size and its rim rings.
          bodies.push(disc(c, c, R * p.core.value * (1 + 0.03 * Math.sin(t * 1.3) + loud * (ferro ? 0.08 : p.out > 0 ? 0.2 : 0.03))));
          // Listening: the rim stands in waves, as liquid metal does on a plate that sound shakes. A quiet voice raises four points,
          // a loud one six, and points and hollows change places with every beat.
          const six = clamp01((loud - 0.45) / 0.3), swing = (0.09 + 0.46 * loud) * hum;
          if (!ferro) for (let i = 0; i < LOBES; i++) {
            const turn = (i / LOBES) * TAU, a = turn + t * 0.3 * (1 - hum), wave = 0.5 + 0.5 * Math.sin(t * (2.3 + i * 0.37) + i * 1.9);
            const ring = swing * ((1 - six) * Math.cos(4 * turn) * Math.cos(t * 8.5) + six * Math.cos(6 * turn + 0.5) * Math.cos(t * 12.5));
            const at = R * (0.3 + far * (0.3 + 0.55 * loud * wave) + hum * (0.27 + ring));
            bodies.push(disc(c + Math.cos(a) * at, c + Math.sin(a) * at, R * (0.5 - 0.18 * far - 0.12 * hum + 0.1 * loud * wave * far)));
          }
          // As ferrofluid: a crown of spikes, each answering the sound a little differently, like the bands of a spectrum.
          if (ferro) p.spikes.forEach((k, i) => {
            const band = 0.5 + 0.5 * Math.sin(t * (3.1 + 4.3 * own(i, 9)) + i * 1.7), a = (i / SPIKES) * TAU - t * 0.22;
            // It bristles finely while it listens and far out while it speaks, and one crest goes round while it thinks.
            const reachOut = state === 'listening' ? 0.1 + loud * (0.3 + 0.9 * band)
              : state === 'speaking' ? 0.16 + loud * (0.55 + 1.15 * band)
                : state === 'thinking' ? 0.14 + 0.62 * Math.max(0, Math.cos(a - t * 2.8)) ** 3 : 0;
            k.target = up * reachOut;
            k.step(dt, 0.002);
            const long = Math.max(0, k.value) * R * 0.95;
            if (long < R * 0.03) return;
            const ux = Math.cos(a), uy = Math.sin(a), from = R * 0.6, to = R * p.core.value * 0.92 + long;
            s.shape.strokes.push({ x1: c + ux * from, y1: c + uy * from, x2: c + ux * to, y2: c + uy * to, radius: R * 0.2 * Math.min(1, long / (R * 0.3)), taper: R * 0.028 });
          });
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
          if (thick > 0.3) s.shape.arc = { radius: mix(R * 0.95, R * 1.9, gone), thickness: thick, start: 0, sweep: TAU };
          // Spikes want a tight join, lobes a loose one.
          solid(s, bodies, R * 0.6, R * (ferro ? mix(0.5, 0.24, up) : 0.5), size * 0.95);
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
