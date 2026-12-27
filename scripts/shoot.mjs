// Saves the pictures of the README into docs/. The kit draws them in a browser: site/shots.tsx holds the scenes.
// Needs the site running (npm run dev), Playwright (npm i --no-save playwright), and ffmpeg and img2webp on the path.
//   node scripts/shoot.mjs [scene ...]     PORT, CHROME (a browser to use), PLAYWRIGHT (where it is installed) and KEEP=1 (keep the frames) are optional.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? 'playwright');
const FPS = 30, BLEND = 0.6;
// seconds: a loop of that length, whose end is faded into its start. Without it, one still picture.
// warm: seconds to let pass first, for a scene that repeats and has to be in its stride.
const SHOTS = {
  banner: { out: 'docs/logo.webp', seconds: 7 },
  parts: { out: 'docs/parts.webp', seconds: 7.2, warm: 7.2, scale: 1.5 },
  metals: { out: 'docs/metals.jpg' },
  og: { out: 'docs/og.jpg', scale: 1 },
};
const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'ignore', 'inherit'] });

const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(SHOTS)) {
  const { out, seconds, warm = 0, scale = 2 } = SHOTS[name], dir = mkdtempSync(join(tmpdir(), 'shoot-'));
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: scale });
  // The page's clock stands still and moves only when told, so every frame is exactly 1/30 s after the last.
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await page.goto(`http://localhost:${process.env.PORT ?? 5173}/liquid-metal-kit/shots.html?scene=${name}`, { waitUntil: 'networkidle' });
  const shot = page.locator('#shot'), file = (i) => join(dir, `${String(i).padStart(4, '0')}.png`);
  await shot.waitFor();
  await page.clock.runFor(500 + warm * 1000);
  if (!seconds) {
    await page.clock.runFor(1500);
    await shot.screenshot({ path: file(0) });
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', file(0), '-q:v', '3', out]);
  } else {
    const keep = Math.round(seconds * FPS), over = Math.round(BLEND * FPS);
    for (let i = 0; i < keep + over; i++) {
      await page.clock.runFor(1000 / FPS);
      await shot.screenshot({ path: file(i), omitBackground: true });
    }
    // The frames past the end fade over the first ones, so the loop has no seam.
    for (let i = 0; i < over; i++) {
      run('ffmpeg', ['-y', '-loglevel', 'error', '-i', file(keep + i), '-i', file(i), '-filter_complex', `[0][1]blend=all_expr='A*${1 - i / over}+B*${i / over}'`, join(dir, 'mix.png')]);
      run('mv', [join(dir, 'mix.png'), file(i)]);
    }
    // -kmax 1 stores every frame whole. Frames stored as changes leave blocks in slow, dark gradients.
    run('img2webp', ['-loop', '0', '-lossy', '-q', '60', '-m', '6', '-kmax', '1', '-d', String(1000 / FPS), ...Array.from({ length: keep }, (_, i) => file(i)), '-o', out]);
  }
  await page.close();
  if (process.env.KEEP) console.log(`frames kept in ${dir}`); else rmSync(dir, { recursive: true });
  console.log(`${name}: ${out}`);
}
await browser.close();
