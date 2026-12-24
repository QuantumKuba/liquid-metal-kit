// Builds the website into dist-site: every page as HTML and as Markdown, with the agent skill beside them.
import { execSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const out = 'dist-site', base = '/liquid-metal-kit/', origin = 'https://quantumkuba.github.io';
const vite = (args) => execSync(`npx vite build --config vite.config.site.ts --logLevel warn ${args}`, { stdio: 'inherit' });
vite('');
vite('--ssr');

const { paths, render } = await import(pathToFileURL(resolve('node_modules/.cache/site-server/server.js')).href);
const template = readFileSync(`${out}/index.html`, 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
async function write(path, file) {
  const { title, description, html } = await render(path), url = origin + path;
  const head = `<title>${esc(title)}</title>\n<meta name="description" content="${esc(description)}">\n<link rel="canonical" href="${url}">\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(description)}">\n<meta property="og:url" content="${url}">`;
  mkdirSync(dirname(`${out}/${file}`), { recursive: true });
  writeFileSync(`${out}/${file}`, template.replace('<!--head-->', () => head).replace('<!--app-->', () => html));
}
for (const path of paths) await write(path, `${path.slice(base.length)}index.html`);
await write(`${base}docs/`, 'docs/index.html');
await write(`${base}404`, '404.html');

copyFileSync('docs/og.jpg', `${out}/og.jpg`);
copyFileSync('skills/liquid-metal-kit/SKILL.md', `${out}/SKILL.md`);
writeFileSync(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${origin}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(`${out}/.nojekyll`, ''); // plain files: GitHub Pages must not run them through Jekyll
console.log(`Site ready in ${out}: ${paths.length} pages`);
process.exit(0);
