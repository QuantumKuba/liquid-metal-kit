/** Turns the Markdown in `site/content` into pages, and back into plain Markdown for people and agents who want that. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';
import { createCssVariablesTheme, createHighlighter, type Highlighter } from 'shiki';
import { missing, propsOf, readSource, sourceOf, type PropTable } from './props';

export type Block =
  | { kind: 'html'; html: string }
  | { kind: 'code'; html: string; raw: string; file: string }
  | { kind: 'preview'; name: string; html: string; raw: string; file: string; tall?: boolean }
  | { kind: 'use'; yes: string[]; no: string[] }
  | { kind: 'props'; of: string; table: PropTable }
  | { kind: 'install' }
  | { kind: 'widget'; name: string };
export interface Heading { id: string; text: string }
export interface Meta { slug: string; title: string; description: string; component?: string; group: string; source?: string }
export interface Page extends Meta { also: string;  blocks: Block[]; toc: Heading[]; markdown: string }
export interface Entry { id: string; slug: string; hash: string; page: string; heading: string; group: string; text: string; /** Other names people look for it by. */ also?: string }

const root = process.cwd();
const read = (path: string): string => readFileSync(join(root, path), 'utf8');
export const SITE = 'https://quantumkuba.github.io/liquid-metal-kit/';
export const REPO = 'https://github.com/QuantumKuba/liquid-metal-kit';

const theme = createCssVariablesTheme({ name: 'kit', variablePrefix: '--code-', fontStyle: false });
let ink: Highlighter | undefined;
const paint = (code: string, lang: string): string => (ink as Highlighter).codeToHtml(code, { lang: lang || 'text', theme: 'kit' }).replace(/ style="background-color:[^"]*"/, '').replace(/ tabindex="0"/, '');
const plain = (html: string): string => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
export const slugOf = (text: string): string => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** `[text](button)` points at a page of the docs. */
const address = (href: string, base: string): string => (/^(https?:|#|\/)/.test(href) ? href : `${base}docs/${href.replace(/^([^#]+)/, '$1/')}`);
function marker(base: string, toc: Heading[] | null) {
  return new Marked({
    renderer: {
      link({ href, tokens }) { const to = address(href, base); return `<a href="${to}"${/^https?:/.test(to) ? ' target="_blank" rel="noreferrer"' : ''}>${this.parser.parseInline(tokens)}</a>`; },
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens), text = plain(html), id = slugOf(text);
        if (depth === 2) toc?.push({ id, text });
        return `<h${depth} id="${id}">${html}</h${depth}>`;
      },
      table(t) { const row = (cells: typeof t.header, tag: string) => `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`; return `<div class="table"><table><thead>${row(t.header, 'th')}</thead><tbody>${t.rows.map((r) => row(r, 'td')).join('')}</tbody></table></div>`; },
    },
  });
}

/** What the agent skill says about a component: the first example, and the notes under it. */
function skillPart(skill: string, name: string): string {
  const example = skill.split(`\n### ${name}\n`)[1]?.split(/\n##/)[0].match(/```tsx\n([\s\S]*?)\n```/)?.[1];
  if (!example) throw new Error(`The skill has no example for ${name}`);
  return example;
}
function usage(skill: string, name: string): string {
  const example = skillPart(skill, name);
  if (/^import /m.test(example)) return example;
  const names = [...new Set(example.match(/\bLiquid[A-Z]\w+/g) ?? [])];
  return `import { ${names.join(', ')} } from 'liquid-metal-kit';\n\n${example}`;
}

const cell = (s: string): string => s.replace(/\|/g, '\\|');
function propsMarkdown(of: string, { props, rest }: PropTable): string {
  const rows = props.map((p) => `| \`${p.name}\`${p.required ? ' (required)' : ''} | \`${cell(p.type)}\` | ${p.fallback ? `\`${cell(p.fallback)}\`` : ''} | ${cell(p.text)} |`);
  return `| Prop | Type | Default | What it does |\n| --- | --- | --- | --- |\n${rows.join('\n')}${rest ? `\n\n\`${of}\` also passes on every other attribute of ${rest === 'element' ? 'its element' : `a \`<${rest}>\``}.` : ''}`;
}

export async function readDocs(base: string): Promise<{ pages: Page[]; entries: Entry[]; watch: string[] }> {
  ink ??= await createHighlighter({ themes: [theme], langs: ['tsx', 'ts', 'bash', 'css', 'md'] });
  readSource(root);
  const skill = read('skills/liquid-metal-kit/SKILL.md'), nav = JSON.parse(read('site/nav.json')) as Array<{ title: string; pages: string[] }>;
  const watch = ['skills/liquid-metal-kit/SKILL.md', 'site/nav.json'].map((f) => join(root, f));
  const pages = nav.flatMap((g) => g.pages.map((slug) => {
    const file = `site/content/${slug}.md`, [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(read(file)) ?? [];
    if (body === undefined) throw new Error(`${file} needs a title and a description at the top`);
    watch.push(join(root, file));
    const field = (k: string) => new RegExp(`^${k}: (.*)$`, 'm').exec(head)?.[1];
    const page: Page = { slug, title: field('title') ?? slug, description: field('description') ?? '', component: field('component'), group: g.title, also: field('also') ?? '', blocks: [], toc: [], markdown: '' };
    if (page.component) page.source = `${REPO}/blob/main/${sourceOf(page.component)}`;
    const md = marker(base, page.toc), inline = marker(base, null), out: string[] = [`# ${page.title}`, page.description];
    const html = (text: string) => { if (text.trim()) { page.blocks.push({ kind: 'html', html: md.parse(text) as string }); out.push(text.trim().replace(/\]\((?!https?:|#|\/)([\w-]+)(#[\w-]+)?\)/g, `](${SITE}docs/$1.md)`)); } };
    const code = (raw: string, lang: string, name: string) => { page.blocks.push({ kind: 'code', raw, html: paint(raw, lang), file: name }); out.push(`\`\`\`${lang}\n${raw}\n\`\`\``); };

    // Blocks of their own: fenced code, `:::use` lists and `::name argument` lines. All else is plain Markdown.
    const parts = body.split(/^(```\w*[^\n]*\n[\s\S]*?\n```|:::use\n[\s\S]*?\n:::end|::[a-z]+[^\n]*)$/m);
    for (const part of parts) {
      const fence = /^```(\w*) ?([^\n]*)\n([\s\S]*?)\n```$/.exec(part), use = /^:::use\n([\s\S]*?)\n:::not\n([\s\S]*?)\n:::end$/.exec(part), call = /^::([a-z]+) ?(.*)$/.exec(part);
      if (fence) code(fence[3], fence[1], fence[2]);
      else if (use) {
        const list = (s: string) => s.split(/^- /m).filter((l) => l.trim()).map((l) => l.trim());
        const link = (s: string) => s.replace(/\]\((?!https?:|#|\/)([\w-]+)\)/g, `](${SITE}docs/$1.md)`);
        page.toc.push({ id: 'when-to-use-it', text: 'When to use it' });
        const [yes, no] = [list(use[1]), list(use[2])];
        page.blocks.push({ kind: 'use', yes: yes.map((l) => inline.parseInline(l) as string), no: no.map((l) => inline.parseInline(l) as string) });
        out.push('## When to use it', yes.map((l) => `- ${link(l)}`).join('\n'), 'Not for:', no.map((l) => `- ${link(l)}`).join('\n'));
      } else if (call) {
        const [, name, arg] = call;
        if (name === 'preview') {
          const [id, tall] = arg.split(' '), raw = read(`site/previews/${id}.tsx`).trim();
          watch.push(join(root, `site/previews/${id}.tsx`));
          page.blocks.push({ kind: 'preview', name: id, raw, html: paint(raw, 'tsx'), file: `${id}.tsx`, tall: tall === 'tall' || undefined });
          out.push(`\`\`\`tsx\n${raw}\n\`\`\``);
        } else if (name === 'install') { html('## Install'); page.blocks.push({ kind: 'install' }); out.push('```bash\nnpm install liquid-metal-kit\n```'); }
        else if (name === 'usage') { html('## Usage'); code(usage(skill, arg), 'tsx', `${slug}.tsx`); }
        else if (name === 'props') {
          for (const of of arg.split(' ')) {
            const table = propsOf(of), title = arg.includes(' ') ? `${of} props` : 'Props';
            html(`## ${title}`);
            page.blocks.push({ kind: 'props', of, table });
            out.push(propsMarkdown(of, table));
          }
        } else page.blocks.push({ kind: 'widget', name });
      } else html(part);
    }
    page.markdown = `${out.join('\n\n')}\n`;
    return page;
  }));

  if (missing.length > 0) throw new Error(`Add a comment in the source to: ${[...new Set(missing)].join(', ')}`);

  const entries = pages.flatMap((p) => {
    const found: Entry[] = [{ id: p.slug, slug: p.slug, hash: '', page: p.title, heading: '', group: p.group, text: `${p.description} ${p.component ?? ''}`, also: p.also }];
    let now = found[0];
    for (const b of p.blocks) {
      if (b.kind === 'html') for (const bit of b.html.split(/(?=<h2 )/)) {
        const h = /^<h2 id="([^"]+)">(.*?)<\/h2>/.exec(bit);
        if (h) { now = { id: `${p.slug}#${h[1]}`, slug: p.slug, hash: h[1], page: p.title, heading: plain(h[2]), group: p.group, text: '' }; found.push(now); }
        now.text += ` ${plain(h ? bit.slice(h[0].length) : bit).replace(/\s+/g, ' ')}`;
      }
      else if (b.kind === 'use') found.push({ id: `${p.slug}#use`, slug: p.slug, hash: 'when-to-use-it', page: p.title, heading: 'When to use it', group: p.group, text: plain([...b.yes, ...b.no].join(' ')) });
      else if (b.kind === 'props') now.text += ` ${b.table.props.map((x) => `${x.name}: ${x.text.replace(/`/g, '')}`).join(' ')}`;
    }
    return found;
  });
  return { pages, entries, watch };
}

export function llms(pages: readonly Page[]): string {
  const { description } = JSON.parse(read('package.json')) as { description: string };
  const groups = [...new Set(pages.map((p) => p.group))];
  return `# Liquid metal kit\n\n> ${description}\n\n- [Agent skill](${SITE}SKILL.md): one file with the rules, which part to use when, and every prop with an example\n- [Source](${REPO})\n${groups.map((g) => `\n## ${g}\n\n${pages.filter((p) => p.group === g).map((p) => `- [${p.title}](${SITE}docs/${p.slug}.md): ${p.description}`).join('\n')}\n`).join('')}`;
}
