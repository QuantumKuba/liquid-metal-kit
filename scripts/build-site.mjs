// Builds the home page for GitHub Pages into dist-liquid, with the package and the agent skill beside it.
import { execSync } from 'node:child_process';
import { copyFileSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const run = (command) => execSync(command, { stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' });
const out = 'dist-liquid';
run('npm run build');
run('npm run build:liquid');
renameSync(`${out}/liquid.html`, `${out}/index.html`);
copyFileSync('docs/og.jpg', `${out}/og.jpg`);
copyFileSync('skills/liquid-metal-kit/SKILL.md', `${out}/SKILL.md`);
// Lets people install before, or without, the npm registry.
const { name, version, description, homepage } = JSON.parse(readFileSync('package.json', 'utf8'));
run(`npm pack --ignore-scripts --pack-destination ${out}`);
renameSync(`${out}/${name}-${version}.tgz`, `${out}/${name}.tgz`);
writeFileSync(`${out}/llms.txt`, `# Liquid metal kit

> ${description}

- [Agent skill](${homepage}SKILL.md): how to install it, which component to use when, and every prop with an example
- [Package](${homepage}${name}.tgz): version ${version}, for npm install
- [Source](https://github.com/QuantumKuba/liquid-metal-kit)
`);
console.log(`Site ready in ${out}`);
