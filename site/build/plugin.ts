/** Serves the docs to the app: `virtual:docs` lists the pages and loads them one by one, `virtual:docs/-index` is the search index. */
import type { Plugin } from 'vite';
import { llms, readDocs } from './content';

export function docs(): Plugin {
  let base = '/', ready: ReturnType<typeof readDocs> | undefined;
  const get = () => (ready ??= readDocs(base));
  return {
    name: 'kit-docs',
    configResolved(c) { base = c.base; },
    resolveId(id) { return id.startsWith('virtual:docs') ? `\0${id}` : undefined; },
    async load(id) {
      if (!id.startsWith('\0virtual:docs')) return;
      const { pages, entries } = await get(), rest = id.slice('\0virtual:docs'.length);
      if (rest === '/-index') return `export default ${JSON.stringify(entries)}`;
      if (rest) return `export default ${JSON.stringify(pages.find((p) => `/${p.slug}` === rest))}`;
      const list = pages.map(({ blocks: _b, toc: _t, markdown: _m, ...meta }) => meta);
      const quick = pages.find((p) => p.slug === 'installation')?.blocks.find((b) => b.kind === 'code' && b.file === 'save.tsx');
      return `export const QUICK = ${JSON.stringify(quick)};\nexport const PAGES = ${JSON.stringify(list)};\nexport const load = {${pages.map((p) => `${JSON.stringify(p.slug)}: () => import('virtual:docs/${p.slug}')`).join(',')}};`;
    },
    async handleHotUpdate({ file, server }) {
      if (!(await get()).watch.includes(file) && !/src[\\/]liquid/.test(file)) return;
      ready = undefined;
      for (const m of server.moduleGraph.idToModuleMap.values()) if (m.id?.startsWith('\0virtual:docs')) server.moduleGraph.invalidateModule(m);
      server.ws.send({ type: 'full-reload' });
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const md = /\/docs\/([\w-]+)\.md$/.exec(req.url?.split('?')[0] ?? ''), { pages } = await get(), page = md && pages.find((p) => p.slug === md[1]);
        if (!page) { next(); return; }
        res.setHeader('content-type', 'text/markdown; charset=utf-8');
        res.end(page.markdown);
      });
    },
    async generateBundle(options) {
      if (/site-server/.test(options.dir ?? '')) return;
      const { pages } = await get();
      for (const p of pages) this.emitFile({ type: 'asset', fileName: `docs/${p.slug}.md`, source: p.markdown });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms(pages) });
    },
  };
}
