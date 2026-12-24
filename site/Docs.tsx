import { useEffect, useState, type ReactNode } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';
import { PAGES } from 'virtual:docs';
import type { Block, Heading } from './build/content';
import { Code, Install, useCopy } from './Code';
import { Icon } from './icons';
import { Lab } from './Lab';
import { PREVIEWS } from './previews';
import { Sidebar } from './Sidebar';
import { BASE, docHref, type Meta, type Page } from './site';
import { Studio } from './Studio';

export function Docs({ page }: { page: Page }) {
  const at = PAGES.findIndex((p) => p.slug === page.slug), before = PAGES[at - 1] as Meta | undefined, after = PAGES[at + 1] as Meta | undefined;
  const [said, copy] = useCopy();
  return (
    <div className="docs">
      <aside className="left"><Sidebar /></aside>
      <main id="content">
        <div className="over">
          <span>{page.group}</span>
          <span className="steps">
            {before && <a className="tool" href={docHref(before.slug)} aria-label={`Previous: ${before.title}`}><Icon name="left" /></a>}
            {after && <a className="tool" href={docHref(after.slug)} aria-label={`Next: ${after.title}`}><Icon name="right" /></a>}
          </span>
        </div>
        <h1 tabIndex={-1}>{page.title}</h1>
        <p className="lead">{page.description}</p>
        <div className="acts">
          <button type="button" className="btn" onClick={() => copy(page.markdown)}><Icon name={said === 'Copied' ? 'check' : 'copy'} /><span aria-live="polite">{said || 'Copy page'}</span></button>
          <a className="btn" href={`${BASE}docs/${page.slug}.md`}>Markdown</a>
          {page.source && <a className="btn" href={page.source}>Source<Icon name="out" size={12} /></a>}
        </div>
        <article className="prose">{page.blocks.map((b, i) => <Part key={i} block={b} />)}</article>
        <nav className="onward" aria-label="More pages">
          {before ? <a href={docHref(before.slug)}><span>Previous</span><b>{before.title}</b></a> : <span />}
          {after && <a href={docHref(after.slug)}><span>Next</span><b>{after.title}</b></a>}
        </nav>
      </main>
      <aside className="right"><Contents toc={page.toc} /></aside>
    </div>
  );
}

function Part({ block: b }: { block: Block }): ReactNode {
  switch (b.kind) {
    // biome-ignore lint/security/noDangerouslySetInnerHtml: made at build time from our own Markdown
    case 'html': return <div dangerouslySetInnerHTML={{ __html: b.html }} />;
    case 'code': return <Code {...b} />;
    case 'preview': return <Preview {...b} />;
    case 'install': return <Install />;
    case 'use': return (
      <section className="use" aria-labelledby="when-to-use-it">
        <h2 id="when-to-use-it">When to use it</h2>
        <div><h3>Use it for</h3><List items={b.yes} icon="check" /></div>
        <div className="not"><h3>Not for</h3><List items={b.no} icon="dash" /></div>
      </section>
    );
    case 'props': return (
      <>
        <div className="table props"><table>
          <thead><tr><th>Prop</th><th>Type</th><th>Default</th></tr></thead>
          <tbody>{b.table.props.map((p) => (
            <tr key={p.name}>
              <td><code>{p.name}</code>{p.required && <span className="must">required</span>}<p>{ticked(p.text)}</p></td>
              <td><code>{p.type}</code></td><td>{p.fallback ? <code>{p.fallback}</code> : <span className="soft" aria-label="none">–</span>}</td>
            </tr>
          ))}</tbody>
        </table></div>
        {b.table.rest && <p>Every other attribute of {b.table.rest === 'element' ? 'its element' : <>a <code>{`<${b.table.rest}>`}</code></>} is passed on.</p>}
      </>
    );
    case 'widget': return b.name === 'studio' ? <Studio /> : b.name === 'lab' ? <div className="panel"><Lab /></div> : <Cards />;
  }
}
/** Text with `code` in backticks. */
const ticked = (s: string): ReactNode => s.split('`').map((t, i) => (i % 2 ? <code key={i}>{t}</code> : t));
// biome-ignore lint/security/noDangerouslySetInnerHtml: made at build time from our own Markdown
const List = ({ items, icon }: { items: string[]; icon: 'check' | 'dash' }) => <ul>{items.map((t) => <li key={t}><Icon name={icon} /><span dangerouslySetInnerHTML={{ __html: t }} /></li>)}</ul>;

const VIEWS = [{ value: 'live', label: 'Preview' }, { value: 'code', label: 'Code' }] as const;
function Preview({ name, raw, html, file, tall }: Extract<Block, { kind: 'preview' }>) {
  const [view, setView] = useState<'live' | 'code'>('live'), Live = PREVIEWS[name];
  return (
    <section className={`preview${tall ? ' tall' : ''}`} aria-label={`Example: ${file}`}>
      <div className="preview-top"><LiquidTabs label="Show" options={VIEWS} value={view} onChange={setView} /><span>{file}</span></div>
      {view === 'live' ? <div className="stage">{Live && <Live />}</div> : <Code raw={raw} html={html} />}
    </section>
  );
}

const SHOWN: ReadonlyArray<[slug: string, preview: string]> = [['button', 'button'], ['menu', 'menu'], ['switch', 'switch'], ['toast', 'toast'], ['tabs', 'tabs'], ['progress', 'progress'], ['drops', 'drops'], ['mark', 'mark'], ['search', 'search'], ['slide-to-confirm', 'slide-to-confirm']];
function Cards() {
  return (
    <div className="cards">
      {SHOWN.map(([slug, preview]) => {
        const p = PAGES.find((x) => x.slug === slug), Live = PREVIEWS[preview];
        return p && <section key={slug}><div className="stage"><Live /></div><a href={docHref(slug)}><b>{p.title}</b><Icon name="right" /><span>{p.description}</span></a></section>;
      })}
    </div>
  );
}

function Contents({ toc }: { toc: Heading[] }) {
  const [now, setNow] = useState(toc[0]?.id);
  useEffect(() => {
    const read = () => {
      const all = toc.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => e !== null);
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      setNow((end ? all[all.length - 1] : (all.filter((e) => e.getBoundingClientRect().top < 140).pop() ?? all[0]))?.id);
    };
    read();
    addEventListener('scroll', read, { passive: true });
    return () => removeEventListener('scroll', read);
  }, [toc]);
  if (toc.length === 0) return null;
  return (
    <nav aria-label="On this page">
      <h2>On this page</h2>
      <ul>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`} aria-current={h.id === now ? 'true' : undefined}>{h.text}</a></li>)}</ul>
      <button type="button" onClick={() => scrollTo({ top: 0 })}><Icon name="up" size={14} />Back to top</button>
    </nav>
  );
}
