import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { floodPage, prepareFlood, GEM_SMOKE_PRESETS, gemSmoke, HEATMAP_PRESETS, heatmap, LIQUID_ACCENTS, LiquidTheme, LiquidToaster, liquidMetal, MOLTEN_PRESETS, molten, type LiquidMaterial, type LiquidMaterialName } from 'liquid-metal-kit';
import { load } from 'virtual:docs';
import { Docs } from './Docs';
import { Header } from './Header';
import { Home } from './Home';
import { Search } from './Search';
import { type Accent, BASE, docHref, FIRST, type Look, match, type Page, type Route, type Site, SiteContext } from './site';

const known = new Map<string, Page>();
export async function open(path: string): Promise<Route> {
  const m = match(path);
  if (m.name !== 'docs') return m;
  const page = known.get(m.slug) ?? (await load[m.slug]()).default;
  known.set(m.slug, page);
  return { name: 'docs', page };
}
export const titleOf = (r: Route): string => (r.name === 'docs' ? `${r.page.title} · Liquid metal kit` : r.name === 'home' ? 'Liquid metal kit: React components made of liquid metal' : 'Page not found · Liquid metal kit');

const STORE = 'liquid-metal-kit';
interface Kept { metal: LiquidMaterialName; accent: Accent; amount: number; look?: Look | null }
/** The material of an effect chosen in the look panel. */
const lookOf = ({ kind, preset, speed }: Look): LiquidMaterial =>
  kind === 'heatmap' ? heatmap({ preset: preset as keyof typeof HEATMAP_PRESETS, speed }) : kind === 'smoke' ? gemSmoke({ preset: preset as keyof typeof GEM_SMOKE_PRESETS, speed }) : molten({ preset: preset as keyof typeof MOLTEN_PRESETS, speed });

/** What a first visit wears. A visitor who picked something else keeps that. */
const START: Look = { kind: 'molten', preset: 'oil', speed: 1 };

export function App({ start }: { start: Route }) {
  const [route, setRoute] = useState(start);
  const [light, setLight] = useState(false), [searching, setSearching] = useState(false);
  const [metal, setMetal] = useState<LiquidMaterialName>('silver'), [accent, setAccent] = useState<Accent>(LIQUID_ACCENTS.aurora), [amount, setAmount] = useState(35);
  const [studio, setStudio] = useState<LiquidMaterial | null>(null), [look, setLook] = useState<Look | null>(START);
  const mixed = useMemo(() => liquidMetal({ metal, accent: accent ?? undefined, accentAmount: amount / 100 }), [metal, accent, amount]);
  const chosen = useMemo(() => (look ? lookOf(look) : null), [look]);
  const worn = studio ?? chosen, material = worn ?? mixed;
  const wear = (m: LiquidMaterial | null) => { setStudio(m); if (m === null && look) { setLook(null); keep({ look: null }); } };
  const now = useRef({ route, material });
  now.current = { route, material };

  // The choice of metal is kept for the next visit.
  useEffect(() => {
    try {
      const k = JSON.parse(localStorage.getItem(STORE) ?? 'null') as Kept | null;
      if (k) { setMetal(k.metal); setAccent(k.accent); setAmount(k.amount); setLook(k.look === undefined ? START : k.look); }
    } catch { /* storage may be off */ }
    const root = document.documentElement, read = () => setLight(root.hasAttribute('data-light')), mo = new MutationObserver(() => flushSync(read)); // at once, or a turn photographs the page with the old icon
    read();
    mo.observe(root, { attributes: true, attributeFilter: ['data-light'] });
    return () => mo.disconnect();
  }, []);
  const keep = (k: Partial<Kept>) => { try { localStorage.setItem(STORE, JSON.stringify({ metal, accent, amount, look, ...k })); } catch { /* storage may be off */ } };

  // Once the page has settled, so the first turn starts as soon as it is asked for.
  useEffect(() => {
    const t = setTimeout(() => { prepareFlood({ wave: 'sweep', material }); prepareFlood({ material }); }, 1200);
    return () => clearTimeout(t);
  }, [material]);

  const land = useCallback((to: Route, hash: string, top: boolean) => {
    flushSync(() => setRoute(to));
    document.title = titleOf(to);
    const at = hash ? document.getElementById(hash) : null;
    if (at) at.scrollIntoView();
    else if (top) scrollTo(0, 0);
    // So a screen reader reads on from the new page, and Tab starts there.
    if (top) document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, []);
  const show = useCallback((href: string) => {
    const url = new URL(href, location.href), m = match(url.pathname), page = m.name === 'docs' ? known.get(m.slug) : undefined;
    if (m.name === 'docs' && !page) { location.assign(href); return; }
    history.pushState(null, '', url);
    land(page ? { name: 'docs', page } : (m as Route), url.hash.slice(1), true);
  }, [land]);
  const turn = useRef(0);
  const go = useCallback((href: string) => {
    const url = new URL(href, location.href), from = now.current.route, m = match(url.pathname), mine = ++turn.current;
    if (m.name === 'docs' && from.name === 'docs' && m.slug === from.page.slug || m.name === 'home' && from.name === 'home') {
      if (url.href !== location.href) history.pushState(null, '', url);
      const at = document.getElementById(url.hash.slice(1));
      if (at) at.scrollIntoView(); else scrollTo(0, 0);
      return;
    }
    const work = open(url.pathname), failed = () => location.assign(href);
    if (from.name !== m.name && from.name !== 'missing' && m.name !== 'missing') {
      floodPage({ wave: 'sweep', from: m.name === 'docs' ? 'left' : 'right', material: now.current.material, work, change: () => { if (mine === turn.current) show(href); } }).catch(failed);
    } else work.then(() => { if (mine === turn.current) show(href); }, failed);
  }, [show]);

  useEffect(() => {
    const back = () => { const mine = ++turn.current; open(location.pathname).then((r) => { if (mine === turn.current) land(r, location.hash.slice(1), false); }, () => location.reload()); };
    // Plain links stay plain links: this only saves the reload.
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin || !a.pathname.startsWith(BASE) || /\.(?!html)\w+$/.test(a.pathname)) return;
      e.preventDefault();
      go(a.href);
    };
    const near = (e: Event) => { const a = (e.target as Element).closest?.('a'); if (a && a.origin === location.origin) void open(a.pathname).catch(() => {}); };
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as Element).closest?.('input,textarea,[contenteditable]');
      if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); setSearching(true); }
    };
    addEventListener('popstate', back);
    document.addEventListener('click', click);
    document.addEventListener('pointerover', near, { passive: true });
    document.addEventListener('keydown', key);
    void open(docHref(FIRST));
    return () => { removeEventListener('popstate', back); document.removeEventListener('click', click); document.removeEventListener('pointerover', near); document.removeEventListener('keydown', key); };
  }, [go, land]);

  const site: Site = {
    route, go, show, ready: (slug) => open(docHref(slug)), light,
    setLight: (on, from) => {
      try { localStorage.setItem(`${STORE}-light`, on ? '1' : ''); } catch { /* storage may be off */ }
      void floodPage({ from, material, change: () => { document.documentElement.toggleAttribute('data-light', on); flushSync(() => setLight(on)); } });
    },
    metal, setMetal: (m) => { wear(null); setMetal(m); keep({ metal: m, look: null }); }, accent, setAccent: (a) => { wear(null); setAccent(a); keep({ accent: a, look: null }); }, amount, setAmount: (n) => { wear(null); setAmount(n); keep({ amount: n, look: null }); },
    worn, wear, look, setLook: (l) => { setStudio(null); setLook(l); keep({ look: l }); }, search: () => setSearching(true),
  };
  return (
    <SiteContext.Provider value={site}>
      <LiquidTheme.Provider value={material}>
        <a className="skip" href="#content">Skip to content</a>
        <Header />
        {route.name === 'home' ? <Home /> : route.name === 'docs' ? <Docs page={route.page} key={route.page.slug} /> : (
          <main className="lost" id="content"><h1 tabIndex={-1}>There is no page here</h1><p>The address may have changed. The search knows every page.</p><p><a href={docHref(FIRST)}>Go to the docs</a></p></main>
        )}
        <Search open={searching} onClose={() => setSearching(false)} />
        <LiquidToaster />
      </LiquidTheme.Provider>
    </SiteContext.Provider>
  );
}
