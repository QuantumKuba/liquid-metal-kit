---
title: Voice orb
component: LiquidOrb
description: A voice for an assistant. A drop of metal that rests, listens, thinks and speaks, and moves with the sound.
also: assistant, AI, voice, speech, microphone, listening, speaking, audio, siri, chat
---
::preview orb tall

:::use
- The face of a voice assistant or an AI chat: one orb that shows whose turn it is.
- Any place where sound comes in or goes out: dictation, a call, a recording.
:::not
- Waiting that has nothing to do with a voice. Use a [Loader](loader).
- More than one on a screen. There is one voice.
:::end

::install
::usage LiquidOrb

## Motion

The four states are told apart by where the metal goes, not by colour.

- **Resting.** One round drop that breathes slowly.
- **Listening.** Sound comes in: rings of metal arrive from outside and sink into the drop, and its rim trembles with what it hears.
- **Thinking.** The drop draws in, and three beads leave it and circle it.
- **Speaking.** Sound goes out: the whole drop swells with every syllable, its rim reaches further, and rings leave it.

Every change of state runs on springs, so one pose flows into the next.

## Following the sound

`level` is how loud the sound is now, from 0 to 1. Give it a number, or a ref that the orb reads on every frame without rendering again. Left out, the orb keeps a rhythm of its own, which is enough for a demo and for a voice you cannot measure.

::preview orb-level

## A real microphone

`useLiquidLevel(stream)` measures a `MediaStream` and returns such a ref. Give it the microphone while the assistant listens, and the stream of the answering voice while it speaks.

::preview orb-mic

## A conversation

::preview orb-chat

## Every look

It takes any `material`: a metal, a mix of your own, or one of the effects in any of their presets.

::preview orb-effects

::props LiquidOrb

## Accessibility

- It is an image named by `label`, and the name ends with the state, such as "Assistant: listening".
- Say the important things in words too: a state that changes is not announced by itself.
- With reduced motion it holds still in each state.
