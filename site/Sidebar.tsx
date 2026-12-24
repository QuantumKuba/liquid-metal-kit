import { useEffect, useRef, useState } from 'react';
import { LiquidTravel } from 'liquid-metal-kit';
import { BASE, docHref, GROUPS, REPO, SPONSOR, useSite } from './site';

/** Where the list was scrolled to, kept while pages change under it. */
let scrolled = 0;

export function Sidebar() {
  const { route } = useSite(), slug = route.name === 'docs' ? route.page.slug : '';
  const box = useRef<HTMLElement>(null), [at, setAt] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const el = box.current, now = el?.querySelector<HTMLElement>('[aria-current]') ?? null, scroller = el?.parentElement;
    setAt(now);
    if (!scroller) return;
    scroller.scrollTop = scrolled;
    if (now) {
      const top = now.offsetTop - scroller.scrollTop;
      if (top < 0 || top > scroller.clientHeight - 60) scroller.scrollTop = now.offsetTop - scroller.clientHeight / 2;
    }
    const keep = () => { scrolled = scroller.scrollTop; };
    keep();
    scroller.addEventListener('scroll', keep, { passive: true });
    return () => scroller.removeEventListener('scroll', keep);
  }, [slug]);
  return (
    <nav ref={box} className="side" aria-label="Docs">
      <LiquidTravel at={at} radius={8} thickness={1.25} />
      {GROUPS.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <ul>{g.pages.map((p) => <li key={p.slug}><a href={docHref(p.slug)} aria-current={p.slug === slug ? 'page' : undefined}>{p.title}</a></li>)}</ul>
        </section>
      ))}
      <section>
        <h2>Elsewhere</h2>
        <ul>
          <li><a href={REPO}>GitHub</a></li>
          <li><a href={`${REPO}/issues`}>Report a problem</a></li>
          <li><a href={SPONSOR}>Sponsor</a></li>
          <li><a href={`${BASE}llms.txt`}>llms.txt</a></li>
        </ul>
      </section>
    </nav>
  );
}
