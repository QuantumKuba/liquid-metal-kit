import type MiniSearch from 'minisearch';
import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { LiquidSearch, LiquidTravel } from 'liquid-metal-kit';
import type { Entry } from './build/content';
import { COMPONENTS, docHref, useSite } from './site';

/** The index comes with the first search, not with the page. */
let index: Promise<MiniSearch<Entry>> | undefined;
const getIndex = () => (index ??= Promise.all([import('minisearch'), import('virtual:docs/-index')]).then(([{ default: Mini }, { default: entries }]) => {
  const m = new Mini<Entry>({ fields: ['page', 'also', 'heading', 'text'], storeFields: ['slug', 'hash', 'page', 'heading', 'group', 'text'], searchOptions: { boost: { page: 6, also: 5, heading: 2.5 }, prefix: true, fuzzy: (t) => (t.length > 3 ? 0.2 : false), combineWith: 'AND' } });
  m.addAll(entries);
  return m;
}));

interface Hit { slug: string; hash: string; title: string; group: string; text: string; terms: string[] }
const START: Hit[] = COMPONENTS.slice(0, 6).map((p) => ({ slug: p.slug, hash: '', title: p.title, group: p.group, text: p.description, terms: [] }));

/** The words around the first match. */
function around(text: string, terms: string[]): string {
  const t = text.trim(), at = Math.max(0, Math.min(...terms.map((w) => t.toLowerCase().indexOf(w)).filter((i) => i >= 0), t.length));
  const from = at === t.length || at < 50 ? 0 : t.indexOf(' ', at - 40) + 1;
  return `${from > 0 ? '… ' : ''}${t.slice(from, from + 130)}${t.length > from + 130 ? ' …' : ''}`;
}
function Marked({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return text;
  const parts = text.split(new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'i'));
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

export function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null), { go } = useSite();
  useEffect(() => { const el = box.current; if (!el) return; if (open && !el.open) el.showModal(); else if (!open && el.open) el.close(); }, [open]);
  return (
    <dialog ref={box} className="finder" aria-label="Search the docs" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {open && <Finder go={(href) => { onClose(); go(href); }} />}
    </dialog>
  );
}

function Finder({ go }: { go: (href: string) => void }) {
  const [text, setText] = useState(''), [hits, setHits] = useState<Hit[]>(START), [busy, setBusy] = useState(false), [on, setOn] = useState(0), [at, setAt] = useState<HTMLElement | null>(null);
  const root = useRef<HTMLDivElement>(null), list = useRef<HTMLDivElement>(null);
  useEffect(() => { root.current?.querySelector('input')?.focus(); void getIndex(); }, []);
  useEffect(() => {
    let current = true;
    setOn(0);
    if (!text.trim()) { setHits(START); return; }
    setBusy(true);
    getIndex().then((m) => {
      if (!current) return;
      setHits(m.search(text).slice(0, 12).map((r) => ({ slug: r.slug, hash: r.hash, title: r.heading ? `${r.page}: ${r.heading}` : r.page, group: r.group, text: around(r.text, r.terms), terms: r.terms })));
      setBusy(false);
    }, () => { if (current) { setHits([]); setBusy(false); } });
    return () => { current = false; };
  }, [text]);
  // Runs after each render: which row is at `on` changes with the results.
  useEffect(() => { const el = list.current?.querySelector<HTMLElement>(`[data-i="${on}"]`) ?? null; if (el !== at) { setAt(el); el?.scrollIntoView({ block: 'nearest' }); } });
  const input = root.current?.querySelector('input');
  useEffect(() => { input?.setAttribute('aria-controls', 'found'); if (hits[on]) input?.setAttribute('aria-activedescendant', `found-${on}`); else input?.removeAttribute('aria-activedescendant'); }, [input, on, hits]);
  const href = (h: Hit) => docHref(h.slug, h.hash);
  const onKeyDown = (e: KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (d && hits.length > 0) { e.preventDefault(); setOn((on + d + hits.length) % hits.length); }
  };
  return (
    <div ref={root} onKeyDown={onKeyDown}>
      <LiquidSearch label="Search the docs" placeholder="Search components, props and guides" value={text} onChange={setText} searching={busy} onSearch={() => { if (hits[on]) go(href(hits[on])); }} hint={<kbd>esc</kbd>} radius={14} height={60} />
      <div ref={list} id="found" role="listbox" aria-label="Results" className="found">
        <LiquidTravel at={at} radius={10} thickness={1.25} />
        {hits.map((h, i) => (
          <a key={h.slug + h.hash + h.title} id={`found-${i}`} data-i={i} role="option" aria-selected={i === on} tabIndex={-1} href={href(h)} onPointerMove={() => { if (i !== on) setOn(i); }}
            onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(href(h)); }}>
            <b><Marked text={h.title} terms={h.terms} /></b><span className="soft">{h.group}</span><p><Marked text={h.text} terms={h.terms} /></p>
          </a>
        ))}
        {hits.length === 0 && !busy && <p className="nothing">Nothing found for “{text}”. Try the name of a part, or a prop such as onChange.</p>}
      </div>
      <p className="lm-sr" aria-live="polite">{text && !busy ? `${hits.length} results` : ''}</p>
    </div>
  );
}
