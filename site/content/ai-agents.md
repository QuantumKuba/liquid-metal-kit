---
title: For AI agents
description: One skill file tells a coding agent which part to use when, every prop, and the mistakes to avoid.
also: skill, Claude, Cursor, Codex, LLM, llms.txt, MCP
---
## Add the skill

Run this in your project. It works with Claude Code, Codex, Cursor, OpenCode and other agents that read skills.

```bash
npx skills add QuantumKuba/liquid-metal-kit
```

After that, ask for what you want. The agent finds the skill by itself when liquid metal comes up.

## Or send a link

Any agent that can read a web page can use the same file. Paste this and finish the sentence.

```text
Read https://quantumkuba.github.io/liquid-metal-kit/SKILL.md, then use Liquid metal kit to
```

## Pages as Markdown

Every page here is also plain Markdown. Add `.md` to its address, or press Copy page at the top. [llms.txt](https://quantumkuba.github.io/liquid-metal-kit/llms.txt) lists them all.

## What the skill covers

- The rules, such as returning the promise and giving effects a height.
- A table of which part suits which need.
- An example and the props of every part. The examples are type-checked against the source, so they compile.

[Read the skill on GitHub](https://github.com/QuantumKuba/liquid-metal-kit/blob/main/skills/liquid-metal-kit/SKILL.md).
