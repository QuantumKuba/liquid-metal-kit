import { useEffect, useRef, useState } from 'react';
import { LiquidMark, LiquidPopover } from 'liquid-metal-kit';
import { DROP, GitHub, Icon } from './icons';
import { Lab } from './Lab';
import { Sidebar } from './Sidebar';
import { BASE, docHref, FIRST, REPO, useSite } from './site';

export function Header() {
  const { route, light, setLight, search } = useSite(), slug = route.name === 'docs' ? route.page.slug : '';
  const parts = route.name === 'docs' && !!(route.page.component || route.page.slug === 'page-turn');
  const here = (on: boolean) => (on ? ('page' as const) : undefined);
  return (
    <header className="top">
      <Drawer />
      <a className="brand" href={BASE}><LiquidMark path={DROP} viewBox={[64, 64]} size={24} flowing={false} /><span>Liquid metal kit</span></a>
      <nav aria-label="Main">
        <a href={docHref(FIRST)} aria-current={here(route.name === 'docs' && !parts && slug !== 'ai-agents')}>Docs</a>
        <a href={docHref('button')} aria-current={here(parts)}>Components</a>
        <a href={docHref('ai-agents')} aria-current={here(slug === 'ai-agents')}>For AI agents</a>
      </nav>
      <div className="tools">
        <button type="button" className="find" onClick={search} aria-label="Search the docs" aria-keyshortcuts="Meta+K Control+K"><Icon name="search" /><span>Search</span><kbd>⌘K</kbd></button>
        <LiquidPopover trigger={<span className="swatch" />} label="Metal and accent colours" align="end" button={{ 'aria-label': 'Change the metal', size: 'md', style: { padding: 0, width: 40 } }}><Lab small /></LiquidPopover>
        <button type="button" className="tool" aria-label={light ? 'Switch to dark' : 'Switch to light'} onClick={(e) => setLight(!light, e.currentTarget)}><Icon name={light ? 'moon' : 'sun'} size={18} /></button>
        <a className="tool" href={REPO} aria-label="Source on GitHub"><GitHub /></a>
      </div>
    </header>
  );
}

/** The side navigation on a phone. */
function Drawer() {
  const [open, setOpen] = useState(false), box = useRef<HTMLDialogElement>(null), { route } = useSite();
  useEffect(() => { const el = box.current; if (!el) return; if (open && !el.open) el.showModal(); else if (!open && el.open) el.close(); }, [open]);
  useEffect(() => setOpen(false), [route]);
  return (
    <>
      <button type="button" className="tool burger" aria-label="Open the menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" size={18} /></button>
      <dialog ref={box} className="drawer" aria-label="Menu" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
        <div>
          <button type="button" className="tool" aria-label="Close the menu" onClick={() => setOpen(false)}><Icon name="close" size={18} /></button>
          {open && <Sidebar />}
        </div>
      </dialog>
    </>
  );
}
