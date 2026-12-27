/** What every page of the site shares: where we are, which metal is worn, and how pages change. */
import { createContext, useContext } from 'react';
import type { LiquidMaterial, LiquidMaterialName } from 'liquid-metal-kit';
import { PAGES } from 'virtual:docs';
import type { Meta, Page } from './build/content';

export const BASE = import.meta.env.BASE_URL;
export const REPO = 'https://github.com/QuantumKuba/liquid-metal-kit';
export const SPONSOR = 'https://github.com/sponsors/QuantumKuba';
export const FIRST = 'introduction';
export type { Meta, Page };
export type Route = { name: 'home' } | { name: 'docs'; page: Page } | { name: 'missing' };

export const docHref = (slug: string, hash = ''): string => `${BASE}docs/${slug}/${hash && `#${hash}`}`;
export const COMPONENTS: readonly Meta[] = PAGES.filter((p) => p.component || p.slug === 'page-turn');
export const GROUPS: ReadonlyArray<{ title: string; pages: readonly Meta[] }> = [...new Set(PAGES.map((p) => p.group))].map((title) => ({ title, pages: PAGES.filter((p) => p.group === title) }));

/** The part of an address this site answers: home, one page of the docs, or nothing. */
export function match(path: string): { name: 'home' | 'missing' } | { name: 'docs'; slug: string } {
  const rest = path.startsWith(BASE) ? path.slice(BASE.length) : path === BASE.slice(0, -1) ? '' : null;
  if (rest === '' || rest === 'index.html') return { name: 'home' };
  const slug = rest === null ? undefined : /^docs(?:\/([\w-]+))?\/?(?:index\.html)?$/.exec(rest);
  if (!slug) return { name: 'missing' };
  const want = slug[1] ?? FIRST;
  return PAGES.some((p) => p.slug === want) ? { name: 'docs', slug: want } : { name: 'missing' };
}

export type Accent = readonly [string, string] | null;
/** An effect the site wears in place of metal: which one, which of its presets, and how fast it moves (1 is its own speed). */
export interface Look { kind: 'heatmap' | 'molten' | 'smoke'; preset: string; speed: number }
export interface Site {
  route: Route;
  /** Goes to an address of this site. Between home and docs the Sweep plays. */
  go: (href: string) => void;
  /** Gets a page ready, so that opening it takes no time. */
  ready: (slug: string) => Promise<unknown>;
  /** Shows a page that is ready, at once. For something that plays the wave itself. */
  show: (href: string) => void;
  light: boolean;
  setLight: (light: boolean, from: Element) => void;
  metal: LiquidMaterialName; setMetal: (m: LiquidMaterialName) => void;
  accent: Accent; setAccent: (a: Accent) => void;
  amount: number; setAmount: (n: number) => void;
  /** An effect worn in place of the metal: one mixed in the studio, or the preset chosen in the look panel. */
  worn: LiquidMaterial | null; wear: (m: LiquidMaterial | null) => void;
  look: Look | null; setLook: (l: Look | null) => void;
  search: () => void;
}
export const SiteContext = createContext<Site | null>(null);
export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error('useSite needs the site around it');
  return site;
}
