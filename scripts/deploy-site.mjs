// Puts dist-liquid on the gh-pages branch, which GitHub Pages serves. It holds only the built page.
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const index = join(tmpdir(), `gh-pages-index-${process.pid}`);
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', env: { ...process.env, GIT_INDEX_FILE: index } }).trim();
const before = git('ls-remote', 'origin', 'refs/heads/gh-pages').split('\t')[0];
if (before) git('fetch', '-q', 'origin', 'gh-pages');
try {
  git('--work-tree=dist-liquid', 'add', '-A', '-f', '.');
  const tree = git('write-tree');
  const commit = git('commit-tree', tree, ...(before ? ['-p', before] : []), '-m', `Home page from ${git('rev-parse', '--short', 'HEAD')}`);
  git('push', '-q', 'origin', `${commit}:refs/heads/gh-pages`);
  console.log(`Home page is on gh-pages (${commit.slice(0, 7)})`);
} finally {
  rmSync(index, { force: true });
}
