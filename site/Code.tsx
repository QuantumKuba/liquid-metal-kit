import { useEffect, useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';
import { Icon } from './icons';

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* not allowed here: try the older way */ }
  const box = document.createElement('textarea');
  box.value = text; box.style.cssText = 'position:fixed;opacity:0'; document.body.append(box); box.select();
  try { return document.execCommand('copy'); } catch { return false; } finally { box.remove(); }
}
/** Says for a moment how the copying went. */
export function useCopy(): [said: 'Copied' | 'Could not copy' | '', copy: (text: string) => void] {
  const [said, setSaid] = useState<'Copied' | 'Could not copy' | ''>('');
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 1800); return () => clearTimeout(t); }, [said]);
  return [said, (text) => { void copyText(text).then((ok) => setSaid(ok ? 'Copied' : 'Could not copy')); }];
}

export function CopyButton({ text, what }: { text: string; what: string }) {
  const [said, copy] = useCopy();
  return <button type="button" className="copy" onClick={() => copy(text)} aria-label={`Copy ${what}`}><Icon name={said === 'Copied' ? 'check' : 'copy'} /><span aria-live="polite">{said || 'Copy'}</span></button>;
}

/** Code with its file name and a copy button. `html` is the coloured version, where there is one. */
export function Code({ raw, html, file = '' }: { raw: string; html?: string; file?: string }) {
  return (
    <div className="code">
      <div className="code-top"><span>{file}</span><CopyButton text={raw} what={file || 'code'} /></div>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: coloured at build time from our own source */}
      {html ? <div className="code-body" tabIndex={0} role="region" aria-label={file || 'Code'} dangerouslySetInnerHTML={{ __html: html }} /> : <div className="code-body" tabIndex={0} role="region" aria-label={file || 'Code'}><pre><code>{raw}</code></pre></div>}
    </div>
  );
}

const WAYS = { npm: 'npm install liquid-metal-kit', pnpm: 'pnpm add liquid-metal-kit', yarn: 'yarn add liquid-metal-kit', bun: 'bun add liquid-metal-kit' } as const;
type Way = keyof typeof WAYS;
const OPTIONS = (Object.keys(WAYS) as Way[]).map((value) => ({ value, label: value }));

export function Install() {
  const [way, setWay] = useState<Way>('npm');
  useEffect(() => { try { const w = localStorage.getItem('liquid-metal-kit-way'); if (w && w in WAYS) setWay(w as Way); } catch { /* storage may be off */ } }, []);
  return (
    <div className="code install">
      <div className="code-top"><LiquidTabs label="Package manager" options={OPTIONS} value={way} onChange={(w) => { setWay(w); try { localStorage.setItem('liquid-metal-kit-way', w); } catch { /* storage may be off */ } }} /><CopyButton text={WAYS[way]} what="the install command" /></div>
      <div className="code-body"><pre><code>{WAYS[way]}</code></pre></div>
    </div>
  );
}
