import { useEffect, useState } from 'react';
import { LiquidButton, LiquidSlideToConfirm } from 'liquid-metal-kit';
import { QUICK } from 'virtual:docs';
import { Code, Install } from './Code';
import { Icon } from './icons';
import { Lab } from './Lab';
import { Logo } from './Logo';
import { PREVIEWS } from './previews';
import { BASE, COMPONENTS, docHref, FIRST, GROUPS, REPO, SPONSOR, useSite } from './site';

export function Home() {
  const { ready, show } = useSite(), [formed, setFormed] = useState(false);
  // One drop is there first, and splits into the mark.
  useEffect(() => setFormed(true), []);
  const Busy = PREVIEWS['button-busy'], Ring = PREVIEWS.ring, Wave = PREVIEWS.wave, Fluid = PREVIEWS.ferrofluid, Drip = PREVIEWS.drip, Digits = PREVIEWS.digits;
  return (
    <main className="home" id="content">
      <section className="hero">
        <Logo size={168} formed={formed} interactive label="The Liquid metal kit mark" style={{ display: 'block', width: '100%', height: 'clamp(260px,40vh,400px)', touchAction: 'pan-y' }} />
        <h1 tabIndex={-1}>Interfaces made of liquid metal</h1>
        <p>{COMPONENTS.length} parts for React that join, stretch, pinch off and come to rest, in any metal and any colours.</p>
        <LiquidSlideToConfirm className="enter" onConfirm={() => ready(FIRST)} pendingLabel="Opening the docs" successLabel="Here they are" resetAfter={0}
          flood={{ wave: 'sweep', from: 'left', change: () => show(docHref(FIRST)) }}>Slide to see every part</LiquidSlideToConfirm>
        <a className="quiet" href={docHref('installation')}>Or go straight to the installation</a>
      </section>

      <Parts />

      <section className="band split">
        <div>
          <h2>Your look, everywhere</h2>
          <p>Mix a metal here, or put on a heatmap, molten chrome or gem smoke in any of their presets. Everything on this site is made with the kit and wears what you choose, the docs included.</p>
        </div>
        <Lab />
      </section>

      <section className="band">
        <h2>It is metal, so it answers a magnet</h2>
        <p>Bring the pointer near. Drops gather and fall, spikes rise, and one number is poured into the next.</p>
        <div className="three">
          <div><div className="stage" style={{ minHeight: 384 }}><Fluid /></div><h3>A magnet raises spikes</h3><p>The pointer is the magnet. <a href={docHref('ferrofluid')}>Ferrofluid</a> leans towards it, and <a href={docHref('magnet')}>any part</a> can do the same.</p></div>
          <div><div className="stage" style={{ minHeight: 384 }}><Drip /></div><h3>Drops form and let go</h3><p>Anything can <a href={docHref('drip')}>drip</a>, <a href={docHref('splash')}>splash</a> under a press, or draw a <a href={docHref('trail')}>trail</a> of beads.</p></div>
          <div><div className="stage" style={{ minHeight: 384 }}><Digits /></div><h3>Numbers are poured, not printed</h3><p>A percentage as <a href={docHref('digits')}>numerals of metal</a>, a <a href={docHref('vessel')}>vessel</a> that fills, or a <a href={docHref('loader')}>loader</a> with no number at all.</p></div>
        </div>
      </section>

      <section className="band">
        <h2>It carries one view into the next</h2>
        <p>Six waves turn a card, a step or the whole page. The way into the docs is one of them.</p>
        <div className="wide-stage"><Wave /></div>
      </section>

      <section className="band">
        <h2>Quiet when it should be</h2>
        <div className="three">
          <div><div className="stage"><Busy /></div><h3>It waits with you</h3><p>Return a promise and the part shows that it is busy until the work is done. Press the button to see.</p></div>
          <div><div className="stage"><Ring /></div><h3>It rests when nothing happens</h3><p>All parts share one WebGL2 context, and a part that has settled asks for no frames.</p></div>
          <div><div className="stage"><span className="still">Still metal</span></div><h3>It never leaves a hole</h3><p>Without WebGL2 the parts draw still metal in CSS, and with reduced motion they hold still. Buttons, fields and dialogs stay real HTML.</p></div>
        </div>
      </section>

      <section className="band split">
        <div>
          <h2>Start with one part</h2>
          <p>React 18 or later is all it needs. There is no provider to set up, and only a server-rendered app imports a stylesheet.</p>
          <Install />
          <p>Would you rather own the code? <code>npx liquid-metal-kit add</code> copies the source into your project.</p>
          <p>Working with an AI agent? <a href={docHref('ai-agents')}>Give it the skill file</a> and it knows every part.</p>
        </div>
        <Code {...QUICK} />
      </section>

      <section className="band sponsor">
        <div>
          <h2>Keep it flowing</h2>
          <p>The kit is free, also in paid products. If it helps your work, you can sponsor Jakub Wojdan on GitHub.</p>
        </div>
        <LiquidButton href={SPONSOR} size="lg" icon={<Icon name="heart" />}>Sponsor on GitHub</LiquidButton>
      </section>
      <Footer />
    </main>
  );
}

/** Every part by name, and beside the names the one you point at, live. */
function Parts() {
  const [slug, setSlug] = useState('date-reel'), part = COMPONENTS.find((p) => p.slug === slug) ?? COMPONENTS[0], Live = PREVIEWS[part.slug];
  return (
    <section className="band parts">
      <div className="names">
        <h2>Every part</h2>
        <ul>{COMPONENTS.map((p) => (
          <li key={p.slug}><a href={docHref(p.slug)} data-on={p.slug === slug ? '' : undefined} onPointerEnter={(e) => { if (e.pointerType !== 'touch') setSlug(p.slug); }} onFocus={() => setSlug(p.slug)}>{p.title}</a></li>
        ))}</ul>
      </div>
      <div className="shown">
        <div className="stage" key={part.slug}>{Live && <Live />}</div>
        <a href={docHref(part.slug)}><b>{part.title}</b><Icon name="right" /><span>{part.description}</span></a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="maps">
        {GROUPS.map((g) => <div key={g.title}><h2>{g.title}</h2><ul>{g.pages.map((p) => <li key={p.slug}><a href={docHref(p.slug)}>{p.title}</a></li>)}</ul></div>)}
        <div><h2>Elsewhere</h2><ul><li><a href={REPO}>GitHub</a></li><li><a href={SPONSOR}>Sponsor</a></li><li><a href={`${BASE}llms.txt`}>llms.txt</a></li><li><a href={`${BASE}SKILL.md`}>Agent skill</a></li></ul></div>
      </div>
      <p>By Jakub Wojdan, under Apache 2.0. Built on metal-fx by Jakub Antalik and the shaders of Paper Design, with a set of parts that follows liquid-glass by Bilal Abdullah Gürşen. <a href={docHref('credits')}>All credits</a></p>
    </footer>
  );
}
