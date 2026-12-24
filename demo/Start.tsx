import { useState, type ReactNode } from 'react';
import { LiquidButton, LiquidRing, LiquidTabs, liquidToast } from '../src/liquid';
import skill from '../skills/liquid-metal-kit/SKILL.md?raw';

/** Set to true once `npm publish` has run: the page then shows the shorter commands. */
const ON_NPM = false;
const SITE = 'https://quantumkuba.github.io/liquid-metal-kit/', FILE = 'liquid-metal-kit.tgz';

/** The first example the agent skill gives for a component, so the page and the skill never disagree. */
export function exampleOf(name: string): string | null {
  const part = skill.split(`\n### ${name}\n`)[1]?.split('\n### ')[0];
  return part?.match(/```tsx\n([\s\S]*?)\n```/)?.[1] ?? null;
}

async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* not allowed here: try the older way */ }
  const box = document.createElement('textarea');
  box.value = text; box.style.cssText = 'position:fixed;opacity:0'; document.body.append(box); box.select();
  try { return document.execCommand('copy'); } catch { return false; } finally { box.remove(); }
}

export function Code({ children, label }: { children: string; label: string }) {
  const [said, setSaid] = useState('');
  const copy = async () => { setSaid(await copyText(children) ? 'Copied' : 'Select it to copy'); setTimeout(() => setSaid(''), 1800); };
  return (
    <div className="code">
      <pre tabIndex={0} aria-label={label}><code>{children}</code></pre>
      <button type="button" className="btn" onClick={copy} aria-label={`Copy: ${label}`}><span aria-live="polite">{said || 'Copy'}</span></button>
    </div>
  );
}

function Step({ title, children }: { title: string; children: ReactNode }) {
  return <li><h3>{title}</h3>{children}</li>;
}

const QUICK = `import {
  LiquidButton, LiquidToaster, liquidToast,
} from 'liquid-metal-kit';

export function Save() {
  return (
    <>
      <LiquidButton onClick={async () => {
        await save();
        liquidToast('Saved');
      }}>
        Save
      </LiquidButton>
      <LiquidToaster />
    </>
  );
}`;

const ASK = `Read ${SITE}SKILL.md, then use Liquid metal kit to `;

export function Start() {
  const [way, setWay] = useState<'package' | 'source'>('package');
  const [agent, setAgent] = useState<'skill' | 'link'>('skill');
  const get = `curl -fLO ${SITE}${FILE}\n`;
  const install = way === 'package'
    ? (ON_NPM ? 'npm install liquid-metal-kit' : `${get}npm install ./${FILE}`)
    : (ON_NPM ? 'npx liquid-metal-kit add' : `${get}npx --package=./${FILE} liquid-metal-kit add`);
  return (
    <div className="start" id="install">
      <section>
        <h2>Install it</h2>
        <p>For React 18 and later. No stylesheet to import, nothing to set up.</p>
        <ol>
          <Step title="Get the kit">
            <LiquidTabs label="How to install" value={way} onChange={setWay} options={[{ value: 'package', label: 'As a package' }, { value: 'source', label: 'Copy the source' }]} />
            <Code label="Install command">{install}</Code>
            <p>{way === 'package' ? (ON_NPM ? 'The usual choice. Updates come with npm.' : 'Run this in your project, and keep the downloaded file there. A shorter npm install comes when the kit is on npm.')
              : 'Puts the components in src/liquid-metal for you to change, and names the one package they need.'}</p>
          </Step>
          <Step title="Use a part">
            <Code label="First example">{QUICK}</Code>
            <div className="try"><LiquidButton size="lg" onClick={async () => { await new Promise((r) => setTimeout(r, 1400)); liquidToast('Saved', { description: 'This is the example above, running.' }); }}>Save</LiquidButton><span className="soft">The same code, live. Press it.</span></div>
          </Step>
        </ol>
      </section>
      <section id="agents">
        <h2>Let your AI agent use it</h2>
        <p>One skill file tells an agent which part to use when, every prop, and the mistakes to avoid.</p>
        <LiquidRing radius={14} thickness={1.5} flowing={false} className="agent">
          <LiquidTabs label="How to give it to an agent" value={agent} onChange={setAgent} options={[{ value: 'skill', label: 'Add the skill' }, { value: 'link', label: 'Send a link' }]} />
          {agent === 'skill' ? <>
            <Code label="Skill command">npx skills add QuantumKuba/liquid-metal-kit</Code>
            <p>Run it in your project. It works with Claude Code, Codex, Cursor, OpenCode and others.</p>
          </> : <>
            <Code label="Message for your agent">{ASK}</Code>
            <p>Paste it to any agent that can read a web page, and finish the sentence.</p>
          </>}
          <div className="ctl">
            <a className="btn" href="https://github.com/QuantumKuba/liquid-metal-kit/blob/main/skills/liquid-metal-kit/SKILL.md">Read the skill</a>
            <CopySkill />
          </div>
        </LiquidRing>
        <ul className="facts">
          <li><b>30</b><span>parts, all keyboard and screen reader friendly</span></li>
          <li><b>3</b><span>effects for logos, words and pictures</span></li>
          <li><b>6</b><span>waves from one view into the next</span></li>
          <li><b>0</b><span>dependencies besides React</span></li>
        </ul>
      </section>
    </div>
  );
}

function CopySkill() {
  const [said, setSaid] = useState('');
  return <button type="button" className="btn" onClick={async () => { setSaid(await copyText(skill) ? 'Copied' : 'Could not copy'); setTimeout(() => setSaid(''), 1800); }}><span aria-live="polite">{said || 'Copy the whole skill'}</span></button>;
}
