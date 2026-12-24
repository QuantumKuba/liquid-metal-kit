/** Writes every page as HTML at build time, so links, search engines and slow connections get text at once. */
import { renderToString } from 'react-dom/server';
import { PAGES } from 'virtual:docs';
import { App, open, titleOf } from './App';
import { BASE, docHref } from './site';

const HOME = 'React components made of liquid metal: buttons, menus, toasts, page turns and logo effects, in any metal and any colours. With docs and live examples.';
export const paths: string[] = [BASE, ...PAGES.map((p) => docHref(p.slug))];
export async function render(path: string): Promise<{ title: string; description: string; html: string }> {
  const route = await open(path);
  return { title: titleOf(route), description: route.name === 'docs' ? route.page.description : HOME, html: renderToString(<App start={route} />) };
}
