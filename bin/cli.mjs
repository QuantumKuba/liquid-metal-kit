#!/usr/bin/env node
// Copies the kit's source into a project, for people who want to own and change it.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const args = process.argv.slice(2);
const force = args.includes('--force');
const [command, folder, ...extra] = args.filter((a) => a !== '--force');

const HELP = `Liquid metal kit ${pkg.version}

  npx liquid-metal-kit add [folder]   Copy the source into your project
                                      (default: src/liquid-metal, or liquid-metal without a src folder)
  --force                             Write over an earlier copy

To use it as a normal package instead:

  npm install liquid-metal-kit

Live preview: ${pkg.homepage}`;

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!command || command === 'help' || args.includes('--help') || args.includes('-h')) {
  console.log(HELP);
  process.exit(0);
}
if (command === '--version' || command === '-v') {
  console.log(pkg.version);
  process.exit(0);
}
const unknown = [folder, ...extra].find((a) => a?.startsWith('-'));
if (command !== 'add' || unknown || extra.length) fail(`Not understood: ${args.join(' ')}\n\n${HELP}`);
if (!existsSync('package.json')) fail('No package.json here. Run this in the root folder of your React project.');

const target = resolve(folder ?? (existsSync('src') ? 'src/liquid-metal' : 'liquid-metal'));
const shown = relative(process.cwd(), target) || '.';
const parts = ['liquid', 'engine/shaders.ts', 'index.ts', 'styles.css', 'LICENSE', 'LICENSE-MIT', 'NOTICE'];
const taken = parts.filter((p) => existsSync(join(target, p)));
if (taken.length && !force) {
  fail(`${shown} already has ${taken.join(', ')}. Nothing was copied.\nPick another folder, or add --force to write over them.`);
}

mkdirSync(join(target, 'engine'), { recursive: true });
cpSync(join(root, 'dist/styles.css'), join(target, 'styles.css'));
cpSync(join(root, 'src/liquid'), join(target, 'liquid'), { recursive: true });
cpSync(join(root, 'src/engine/shaders.ts'), join(target, 'engine/shaders.ts'));
for (const name of ['LICENSE', 'LICENSE-MIT', 'NOTICE']) cpSync(join(root, name), join(target, name));
writeFileSync(join(target, 'index.ts'), "export * from './liquid';\n");

const shaders = `@paper-design/shaders@${pkg.devDependencies['@paper-design/shaders'].replace('^', '')}`;
console.log(`Copied Liquid metal kit ${pkg.version} to ${shown}

Next:
  1. npm install ${shaders}
  2. import { LiquidButton } from './${shown.replace(/\\/g, '/').replace(/^src\//, '')}';

In Next.js, put 'use client' at the top of the file that uses it, and import its styles.css
in the root layout, before your own CSS.
Working with an AI agent? npx skills add QuantumKuba/liquid-metal-kit
Keep LICENSE, LICENSE-MIT and NOTICE with the copy: they credit the people whose work it builds on.`);
