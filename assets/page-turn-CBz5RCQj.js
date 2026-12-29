const o={slug:"page-turn",title:"Page turn",description:"The whole page turns behind liquid metal, as a flood or as one of the six waves.",group:"Motion",also:"transition, view transition, route, flood, floodPage",blocks:[{kind:"preview",name:"page-turn",raw:`import { useState } from 'react';
import { flushSync } from 'react-dom';
import { floodPage, LiquidButton, LiquidTabs, type LiquidWaveName } from 'liquid-metal-kit';

type Way = 'flood' | LiquidWaveName;
const WAYS = (['flood', 'sweep', 'tide', 'pour', 'drops'] as const).map((value) => ({ value, label: value }));

export default function Turn() {
  const [way, setWay] = useState<Way>('sweep');
  const flip = () => document.documentElement.toggleAttribute('data-light');
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidTabs label="How the page turns" options={WAYS} value={way} onChange={setWay} />
      <LiquidButton size="lg" onClick={(e) => {
        void floodPage({
          wave: way === 'flood' ? undefined : way,
          from: way === 'flood' ? e.currentTarget : undefined,
          change: () => flushSync(flip),
        });
      }}>
        Turn the page
      </LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { flushSync } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react-dom'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { floodPage</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTabs</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-keyword)"> type</span><span style="color:var(--code-foreground)"> LiquidWaveName } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">type</span><span style="color:var(--code-token-function)"> Way</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-string-expression)"> 'flood'</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-function)"> LiquidWaveName</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> WAYS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> ([</span><span style="color:var(--code-token-string-expression)">'flood'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'sweep'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'tide'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'pour'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'drops'</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">((value) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> ({ value</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> value }));</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Turn</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">way</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setWay</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-function)">Way</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'sweep'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-token-function)"> flip</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-constant)"> document</span><span style="color:var(--code-token-function)">.</span><span style="color:var(--code-token-constant)">documentElement</span><span style="color:var(--code-token-function)">.toggleAttribute</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'data-light'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"How the page turns"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">WAYS</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{way} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setWay} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(e) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">        void</span><span style="color:var(--code-token-function)"> floodPage</span><span style="color:var(--code-foreground)">({</span></span>
<span class="line"><span style="color:var(--code-foreground)">          wave</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> way </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-token-string-expression)"> 'flood'</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> undefined</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-foreground)"> way</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">          from</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> way </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-token-string-expression)"> 'flood'</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> e</span><span style="color:var(--code-foreground)">.currentTarget </span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> undefined</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-token-function)">          change</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> flushSync</span><span style="color:var(--code-foreground)">(flip)</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">        });</span></span>
<span class="line"><span style="color:var(--code-foreground)">      }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        Turn the page</span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"page-turn.tsx"},{kind:"use",yes:["Entering an app, or moving between its main parts.","Switching between light and dark."],no:["Every link. Keep it for moments that matter.",'One card on a page. Use a <a href="/liquid-metal-kit/docs/wave/">Wave</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:`<h2 id="usage">Usage</h2><p><code>floodPage</code> takes a function that changes the page. The new page has to be there when it returns, so in React wrap the change in <code>flushSync</code>.</p>
`},{kind:"code",raw:`import { flushSync } from 'react-dom';
import { floodPage } from 'liquid-metal-kit';

export async function open(button: HTMLElement, show: () => void) {
  await floodPage({ from: button, change: () => flushSync(show) });
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { flushSync } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react-dom'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { floodPage } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> async</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> open</span><span style="color:var(--code-foreground)">(button</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> HTMLElement</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> show</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-constant)"> void</span><span style="color:var(--code-foreground)">) {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  await</span><span style="color:var(--code-token-function)"> floodPage</span><span style="color:var(--code-foreground)">({ from</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> button</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> change</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> flushSync</span><span style="color:var(--code-foreground)">(show) });</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"open.tsx"},{kind:"html",html:`<p><code>change</code> runs exactly once, also where nothing can play. The promise settles when the metal has left the screen.</p>
<h2 id="with-a-wave">With a wave</h2><p>Name one of the waves of <a href="/liquid-metal-kit/docs/wave/">Wave</a>. It starts from its usual side unless you say otherwise. The way into these docs from the home page is this, with <code>sweep</code>.</p>
`},{kind:"code",raw:"await floodPage({ wave: 'sweep', change: () => flushSync(show) });",html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">await</span><span style="color:var(--code-token-function)"> floodPage</span><span style="color:var(--code-foreground)">({ wave</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'sweep'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> change</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> flushSync</span><span style="color:var(--code-foreground)">(show) });</span></span></code></pre>`,file:""},{kind:"html",html:`<h2 id="options">Options</h2><div class="table"><table><thead><tr><th>Option</th><th>Default</th><th>What it does</th></tr></thead><tbody><tr><td><code>change</code></td><td>required</td><td>Turns the page.</td></tr><tr><td><code>from</code></td><td><code>&#39;top&#39;</code></td><td>A side, an element or a point the metal starts from.</td></tr><tr><td><code>wave</code></td><td></td><td>One of the six waves, or a wave of your own.</td></tr><tr><td><code>work</code></td><td></td><td>A promise to wait for first. The page leans in meanwhile.</td></tr><tr><td><code>material</code></td><td><code>&#39;silver&#39;</code></td><td>The metal.</td></tr><tr><td><code>duration</code></td><td><code>1500</code></td><td>Milliseconds for the crossing. Each wave has its own usual length.</td></tr></tbody></table></div><h2 id="a-quick-first-turn">A quick first turn</h2><p>The first turn of a visit has to build what it draws with, and on a phone that can hold it up for a moment. <code>prepareFlood</code> does it ahead of time. Call it once the page has settled, with the <code>wave</code> and the <code>material</code> the turn will have.</p>
`},{kind:"code",raw:`import { prepareFlood } from 'liquid-metal-kit';

useEffect(() => {
  const later = setTimeout(() => prepareFlood({ wave: 'sweep' }), 1200);
  return () => clearTimeout(later);
}, []);`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { prepareFlood } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-function)">useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-token-constant)"> later</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> prepareFlood</span><span style="color:var(--code-foreground)">({ wave</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'sweep'</span><span style="color:var(--code-foreground)"> })</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1200</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearTimeout</span><span style="color:var(--code-foreground)">(later);</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> []);</span></span></code></pre>`,file:""},{kind:"html",html:`<h2 id="bending-without-turning">Bending without turning</h2><p><code>ripplePage</code> sends a crest over the page and changes nothing. It is what a <a href="/liquid-metal-kit/docs/toast/">Toast</a> does as it arrives.</p>
`},{kind:"code",raw:`import { ripplePage } from 'liquid-metal-kit';

ripplePage({ x: 200, y: 80 });
ripplePage({ x: 200, y: 80 }, { metal: 0 }); // bends and blurs, without metal`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { ripplePage } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-function)">ripplePage</span><span style="color:var(--code-foreground)">({ x</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 200</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> y</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 80</span><span style="color:var(--code-foreground)"> });</span></span>
<span class="line"><span style="color:var(--code-token-function)">ripplePage</span><span style="color:var(--code-foreground)">({ x</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 200</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> y</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 80</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { metal</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)"> }); </span><span style="color:var(--code-token-comment)">// bends and blurs, without metal</span></span></code></pre>`,file:""},{kind:"html",html:`<h2 id="what-it-cannot-see">What it cannot see</h2><p>What bends is a picture of the page. Images from other sites that do not allow it, and <code>::before</code> and <code>::after</code>, are missing from that picture. They can vanish for a moment as the metal passes.</p>
<h2 id="accessibility">Accessibility</h2><ul>
<li>With reduced motion the page changes at once.</li>
<li>It does not move focus. After a turn, put focus on the heading of the new page.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"with-a-wave",text:"With a wave"},{id:"options",text:"Options"},{id:"a-quick-first-turn",text:"A quick first turn"},{id:"bending-without-turning",text:"Bending without turning"},{id:"what-it-cannot-see",text:"What it cannot see"},{id:"accessibility",text:"Accessibility"}],markdown:`# Page turn

The whole page turns behind liquid metal, as a flood or as one of the six waves.

\`\`\`tsx
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { floodPage, LiquidButton, LiquidTabs, type LiquidWaveName } from 'liquid-metal-kit';

type Way = 'flood' | LiquidWaveName;
const WAYS = (['flood', 'sweep', 'tide', 'pour', 'drops'] as const).map((value) => ({ value, label: value }));

export default function Turn() {
  const [way, setWay] = useState<Way>('sweep');
  const flip = () => document.documentElement.toggleAttribute('data-light');
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidTabs label="How the page turns" options={WAYS} value={way} onChange={setWay} />
      <LiquidButton size="lg" onClick={(e) => {
        void floodPage({
          wave: way === 'flood' ? undefined : way,
          from: way === 'flood' ? e.currentTarget : undefined,
          change: () => flushSync(flip),
        });
      }}>
        Turn the page
      </LiquidButton>
    </div>
  );
}
\`\`\`

## When to use it

- Entering an app, or moving between its main parts.
- Switching between light and dark.

Not for:

- Every link. Keep it for moments that matter.
- One card on a page. Use a [Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`floodPage\` takes a function that changes the page. The new page has to be there when it returns, so in React wrap the change in \`flushSync\`.

\`\`\`tsx
import { flushSync } from 'react-dom';
import { floodPage } from 'liquid-metal-kit';

export async function open(button: HTMLElement, show: () => void) {
  await floodPage({ from: button, change: () => flushSync(show) });
}
\`\`\`

\`change\` runs exactly once, also where nothing can play. The promise settles when the metal has left the screen.

## With a wave

Name one of the waves of [Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md). It starts from its usual side unless you say otherwise. The way into these docs from the home page is this, with \`sweep\`.

\`\`\`tsx
await floodPage({ wave: 'sweep', change: () => flushSync(show) });
\`\`\`

## Options

| Option | Default | What it does |
| --- | --- | --- |
| \`change\` | required | Turns the page. |
| \`from\` | \`'top'\` | A side, an element or a point the metal starts from. |
| \`wave\` | | One of the six waves, or a wave of your own. |
| \`work\` | | A promise to wait for first. The page leans in meanwhile. |
| \`material\` | \`'silver'\` | The metal. |
| \`duration\` | \`1500\` | Milliseconds for the crossing. Each wave has its own usual length. |

## A quick first turn

The first turn of a visit has to build what it draws with, and on a phone that can hold it up for a moment. \`prepareFlood\` does it ahead of time. Call it once the page has settled, with the \`wave\` and the \`material\` the turn will have.

\`\`\`tsx
import { prepareFlood } from 'liquid-metal-kit';

useEffect(() => {
  const later = setTimeout(() => prepareFlood({ wave: 'sweep' }), 1200);
  return () => clearTimeout(later);
}, []);
\`\`\`

## Bending without turning

\`ripplePage\` sends a crest over the page and changes nothing. It is what a [Toast](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md) does as it arrives.

\`\`\`tsx
import { ripplePage } from 'liquid-metal-kit';

ripplePage({ x: 200, y: 80 });
ripplePage({ x: 200, y: 80 }, { metal: 0 }); // bends and blurs, without metal
\`\`\`

## What it cannot see

What bends is a picture of the page. Images from other sites that do not allow it, and \`::before\` and \`::after\`, are missing from that picture. They can vanish for a moment as the metal passes.

## Accessibility

- With reduced motion the page changes at once.
- It does not move focus. After a turn, put focus on the heading of the new page.
`};export{o as default};
