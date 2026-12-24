// Type-checks every example in the agent skill against the source, and looks for exports it forgets.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const skill = readFileSync('skills/liquid-metal-kit/SKILL.md', 'utf8');
const blocks = [...skill.matchAll(/```(tsx|ts)\n([\s\S]*?)```/g)].map((m) => ({ kind: m[1], code: m[2], line: skill.slice(0, m.index).split('\n').length + 1 }));
const dir = 'node_modules/.cache/skill';
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });

// Stands in for what a reader's own code would hold.
const given = `import * as Kit from 'liquid-metal-kit'; import type { FC } from 'react';
declare const save: () => Promise<void>, remove: () => Promise<void>, copy: () => void, share: () => void, undo: () => void, find: (q: string) => void;
declare const on: boolean, setOn: (v: boolean) => void, open: boolean, setOpen: (v: boolean) => void, busy: boolean, text: string, setText: (v: string) => void;
declare const amount: number, setAmount: (v: number) => void, done: number, total: number, when: string, setWhen: (v: string) => void, quotes: string[];
declare const view: 'all' | 'mine', setView: (v: 'all' | 'mine') => void, language: 'en' | 'pl' | null, setLanguage: (v: 'en' | 'pl') => void;
declare const ShareIcon: FC, HomeIcon: FC, Answer: FC<{ onBack: () => void }>, Question: FC<{ onAsk: () => void }>;
`;
blocks.forEach(({ kind, code }, i) => {
  const names = [...new Set(code.match(/\b(Liquid[A-Z]\w+|liquidToast)\b/g) ?? [])];
  const body = code.startsWith('import') ? code : `${given}const { ${names.join(', ')} } = Kit;\n${kind === 'ts' ? code : `export const Example = () => <>\n${code}</>;\n`}`;
  writeFileSync(`${dir}/example-line-${blocks[i].line}.tsx`, body);
});
writeFileSync(`${dir}/tsconfig.json`, JSON.stringify({ extends: '../../../tsconfig.json', compilerOptions: { baseUrl: '../../..', paths: { 'liquid-metal-kit': ['src/index.ts'] } }, include: ['*.tsx'], exclude: [] }));
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', dir], { stdio: 'inherit' });

const index = readFileSync('src/liquid/index.ts', 'utf8').replace(/type \w+/g, '');
const missing = [...new Set(index.match(/\bLiquid[A-Z]\w+/g))].filter((n) => !skill.includes(n) && !['LiquidLayer', 'LiquidTravel', 'LiquidLook'].includes(n));
if (missing.length) { console.error('Not in the skill:', missing.join(', ')); process.exit(1); }
console.log(`Skill: ${blocks.length} examples type-check, every component is covered.`);
