# Voice orb

A voice for an assistant. A drop of metal that rests, listens, thinks and speaks, and moves with the sound.

```tsx
import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;

export default function Assistant() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <LiquidOrb state={state} size={220} />
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}
```

## When to use it

- The face of a voice assistant or an AI chat: one orb that shows whose turn it is.
- Any place where sound comes in or goes out: dictation, a call, a recording.

Not for:

- Waiting that has nothing to do with a voice. Use a [Loader](https://quantumkuba.github.io/liquid-metal-kit/docs/loader.md).
- More than one on a screen. There is one voice.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidOrb } from 'liquid-metal-kit';

<LiquidOrb state={busy ? 'thinking' : 'listening'} size={160} />
```

## Motion

The four states are told apart by where the metal goes, not by colour.

- **Resting.** One round drop that breathes slowly.
- **Listening.** Sound comes in. The drop rings with it: its rim stands in waves, as liquid metal does on a plate that sound shakes. A quiet voice raises four points and a loud one six, and points and hollows change places with every beat. Rings of metal arrive from outside and sink into it.
- **Thinking.** The drop draws in, and three beads leave it and circle it.
- **Speaking.** Sound goes out. The whole drop swells with every syllable, its rim reaches further, and rings leave it.

Every change of state runs on springs, so one pose flows into the next.

## Three variants

`variant="drop"` is the one above. The other two make more of the metal.

- **Ferrofluid.** All spikes, as ferrofluid raises at a magnet. Each answers the sound a little differently, like the bands of a spectrum. They are fine while it listens, shoot far out while it speaks, and one crest of them goes round while it thinks.
- **Drops.** A drop with a cloud of nine smaller ones, moved by physics alone: a spring draws each to its place, its neighbours push it off, and sound throws it. Listening, they float round the drop and every sound pulls them into it. Speaking, they sit inside it and every syllable throws them off, further for louder, before they fall back. Thinking, they chase each other round it.

```tsx
import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;
const VARIANTS = [['drop', 'Drop'], ['ferrofluid', 'Ferrofluid'], ['drops', 'Drops']] as const;

// The three variants in the same state, each keeping its own rhythm as a voice would.
export default function Variants() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 14 }}>
      <div className="row" style={{ gap: 20 }}>
        {VARIANTS.map(([variant, name]) => (
          <div key={variant} className="col" style={{ alignItems: 'center', gap: 2 }}>
            <LiquidOrb variant={variant} state={state} size={184} label={name} />
            <span className="soft" style={{ fontSize: 13 }}>{name}</span>
          </div>
        ))}
      </div>
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}
```

## Following the sound

`level` is how loud the sound is now, from 0 to 1. Give it a number, or a ref that the orb reads on every frame without rendering again. Left out, the orb keeps a rhythm of its own, which is enough for a demo and for a voice you cannot measure.

```tsx
import { useState } from 'react';
import { LiquidOrb, LiquidSlider } from 'liquid-metal-kit';

// The same sound level given to one that listens and one that speaks. Drag it up and down as a voice would go.
export default function Loudness() {
  const [loud, setLoud] = useState(55);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 12 }}>
      <div className="row" style={{ gap: 36 }}>
        <LiquidOrb state="listening" level={loud / 100} size={170} label="Listening" />
        <LiquidOrb state="speaking" level={loud / 100} size={170} label="Speaking" />
      </div>
      <LiquidSlider label="How loud" value={loud} onChange={setLoud} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
```

## A real microphone

`useLiquidLevel(stream)` measures a `MediaStream` and returns such a ref. Give it the microphone while the assistant listens, and the stream of the answering voice while it speaks.

```tsx
import { useEffect, useState } from 'react';
import { LiquidButton, LiquidOrb, useLiquidLevel } from 'liquid-metal-kit';

// Your own voice: the microphone is asked for only when you press the button, and nothing is recorded or sent.
export default function Microphone() {
  const [stream, setStream] = useState<MediaStream | null>(null), [refused, setRefused] = useState(false);
  const level = useLiquidLevel(stream);
  useEffect(() => () => stream?.getTracks().forEach((t) => t.stop()), [stream]);
  const listen = async () => {
    if (stream) { setStream(null); return; }
    try { setStream(await navigator.mediaDevices.getUserMedia({ audio: true })); setRefused(false); } catch { setRefused(true); }
  };
  return (
    <div className="col" style={{ alignItems: 'center', gap: 16 }}>
      <LiquidOrb state={stream ? 'listening' : 'idle'} level={level} size={200} />
      <LiquidButton variant="outline" onClick={listen}>{stream ? 'Stop listening' : 'Listen to my microphone'}</LiquidButton>
      {refused && <span className="soft" role="status">The browser did not allow the microphone.</span>}
    </div>
  );
}
```

## A conversation

```tsx
import { useEffect, useState } from 'react';
import { LiquidOrb } from 'liquid-metal-kit';

const TURNS = [['listening', 'What should I cook tonight?', 2600], ['thinking', '', 1800], ['speaking', 'You have eggs, rice and spring onions. Fried rice takes ten minutes.', 3600], ['idle', '', 1600]] as const;

// A whole turn of a conversation, looping: it listens, thinks, answers, and rests.
export default function Conversation() {
  const [at, setAt] = useState(0), [state, words, wait] = TURNS[at];
  useEffect(() => {
    const t = setTimeout(() => setAt((at + 1) % TURNS.length), wait);
    return () => clearTimeout(t);
  }, [at, wait]);
  return (
    <div className="row" style={{ gap: 20, flexWrap: 'nowrap', width: 'min(460px, 100%)', justifyContent: 'flex-start' }}>
      <LiquidOrb state={state} size={96} />
      <p style={{ minHeight: 52, margin: 0 }} aria-live="polite">{words || (state === 'thinking' ? 'Thinking' : 'Say something')}</p>
    </div>
  );
}
```

## Every look

It takes any `material`: a metal, a mix of your own, or one of the effects in any of their presets.

```tsx
import { gemSmoke, heatmap, LiquidOrb, liquidMetal, molten } from 'liquid-metal-kit';

const LOOKS = [
  ['Gold', 'gold'], ['Orchid', liquidMetal({ metal: 'graphite', accent: ['#ff4fa3', '#8a4dff'], accentAmount: 0.7 })],
  ['Gem smoke, opal', gemSmoke({ preset: 'opal' })], ['Gem smoke, fire', gemSmoke({ preset: 'fire' })],
  ['Heatmap, infra', heatmap({ preset: 'infra' })], ['Heatmap, aurora', heatmap({ preset: 'aurora' })],
  ['Molten, oil', molten({ preset: 'oil' })], ['Molten, stripes', molten({ preset: 'stripes' })],
] as const;

// One voice in eight looks: two metals, and the three effects in two of their presets each.
export default function Looks() {
  return (
    <div className="row" style={{ gap: 18 }}>
      {LOOKS.map(([name, look], i) => (
        <div key={name} className="col" style={{ alignItems: 'center', gap: 4 }}>
          <LiquidOrb state={i % 2 === 0 ? 'speaking' : 'listening'} material={look} size={132} label={name} />
          <span className="soft" style={{ fontSize: 13 }}>{name}</span>
        </div>
      ))}
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `state` | `'idle' \| 'listening' \| 'thinking' \| 'speaking'` | `'idle'` | What the assistant is doing. |
| `level` | `number \| { readonly current: number }` |  | How loud the sound is now, 0..1: a number, or a ref that is read on every frame, as `useLiquidLevel` gives. Left out, it keeps a rhythm of its own. |
| `variant` | `'drop' \| 'ferrofluid' \| 'drops'` | `'drop'` | `drop` is one body of metal that rings and swells. `ferrofluid` is all spikes, which the sound raises. `drops` is a drop with a cloud of smaller ones that sound pulls in and throws off. |
| `size` | `number` | `160` | Width and height, CSS px. |
| `label` | `string` | `'Assistant'` | Accessible name. The state is said after it. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidOrb` also passes on every other attribute of a `<div>`.

## Accessibility

- It is an image named by `label`, and the name ends with the state, such as "Assistant: listening".
- Say the important things in words too: a state that changes is not announced by itself.
- With reduced motion it holds still in each state.
