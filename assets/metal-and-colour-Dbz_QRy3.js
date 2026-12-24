const o={slug:"metal-and-colour",title:"Metal and colour",description:"Four metals, any two accent colours, and three effects that every part can wear.",group:"Look",also:"theme, color, colour, accent, gold, silver, brand, provider",blocks:[{kind:"widget",name:"lab"},{kind:"html",html:`<h2 id="metals">Metals</h2><p><code>material</code> takes a name. Silver is what you get when you say nothing.</p>
`},{kind:"preview",name:"metals",raw:`import { LiquidButton, LiquidTheme } from 'liquid-metal-kit';

const METALS = ['silver', 'graphite', 'chromatic', 'gold'] as const;

export default function Metals() {
  return (
    <div className="row">
      {METALS.map((metal) => (
        <LiquidTheme.Provider key={metal} value={metal}>
          <LiquidButton size="lg">{metal}</LiquidButton>
        </LiquidTheme.Provider>
      ))}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTheme } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> METALS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'silver'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'graphite'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'chromatic'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'gold'</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Metals</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {</span><span style="color:var(--code-token-constant)">METALS</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">((metal) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTheme.Provider</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{metal} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{metal}></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-foreground)">>{metal}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidTheme.Provider</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      ))}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"metals.tsx"},{kind:"html",html:`<h2 id="accents">Accents</h2><p><code>liquidMetal()</code> mixes a metal of your own. The accent is one hex colour or two, and they run through it like ink.</p>
`},{kind:"preview",name:"accents",raw:`import { LIQUID_ACCENTS, LiquidButton, liquidMetal } from 'liquid-metal-kit';

// Made once, outside the component, so it does not change on every render.
const MIXES = Object.entries(LIQUID_ACCENTS).map(([name, accent]) => [name, liquidMetal({ accent, accentAmount: 0.55 })] as const);

export default function Accents() {
  return (
    <div className="row">
      {MIXES.map(([name, material]) => <LiquidButton key={name} size="lg" material={material}>{name}</LiquidButton>)}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LIQUID_ACCENTS</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> liquidMetal } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Made once, outside the component, so it does not change on every render.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> MIXES</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-constant)"> Object</span><span style="color:var(--code-token-function)">.entries</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">LIQUID_ACCENTS</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">(([name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> accent]) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> [name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> liquidMetal</span><span style="color:var(--code-foreground)">({ accent</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> accentAmount</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 0.55</span><span style="color:var(--code-foreground)"> })] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Accents</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {</span><span style="color:var(--code-token-constant)">MIXES</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">(([name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> material]) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{material}>{name}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>)}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"accents.tsx"},{kind:"html",html:`<p>It also takes <code>accentAmount</code>, <code>dispersion</code>, <code>softness</code> and <code>distortion</code> from 0 to 1, <code>repetition</code> as a number of bands, and <code>speed</code>, where 0 is still.</p>
<h2 id="set-it-once">Set it once</h2><p>Wrap a page or a section in <code>LiquidTheme.Provider</code>. Every part inside wears that metal, and <code>material</code> on one part makes an exception. Create the metal outside your component, or in <code>useMemo</code>.</p>
`},{kind:"code",raw:`import { LiquidButton, LiquidTheme, liquidMetal } from 'liquid-metal-kit';

const brand = liquidMetal({ metal: 'graphite', accent: ['#19e6b1', '#5b6cff'], accentAmount: 0.45 });

export function Page() {
  return (
    <LiquidTheme.Provider value={brand}>
      <LiquidButton>Wears the brand metal</LiquidButton>
      <LiquidButton material="gold">Wears gold</LiquidButton>
    </LiquidTheme.Provider>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTheme</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> liquidMetal } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> brand</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> liquidMetal</span><span style="color:var(--code-foreground)">({ metal</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'graphite'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> accent</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'#19e6b1'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> '#5b6cff'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> accentAmount</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 0.45</span><span style="color:var(--code-foreground)"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Page</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTheme.Provider</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{brand}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>Wears the brand metal&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)">>Wears gold&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidTheme.Provider</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"theme.tsx"},{kind:"html",html:`<h2 id="effects-as-a-metal">Effects as a metal</h2><p><a href="/liquid-metal-kit/docs/heatmap/">Heatmap</a>, <a href="/liquid-metal-kit/docs/molten/">Molten</a> and <a href="/liquid-metal-kit/docs/gem-smoke/">Gem smoke</a> can fill a logo, and they can also be worn by any part.</p>
`},{kind:"preview",name:"worn-effects",raw:`import { gemSmoke, heatmap, LiquidButton, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

export default function Worn() {
  return (
    <div className="row">
      <LiquidButton size="lg" material={smoke}>Gem smoke</LiquidButton>
      <LiquidButton size="lg" material={heat}>Heatmap</LiquidButton>
      <LiquidButton size="lg" material={oil}>Molten</LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { gemSmoke</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> heatmap</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> molten } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> smoke</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> gemSmoke</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'opal'</span><span style="color:var(--code-foreground)"> })</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> heat</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> heatmap</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'infra'</span><span style="color:var(--code-foreground)"> })</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> oil</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> molten</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'oil'</span><span style="color:var(--code-foreground)"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Worn</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{smoke}>Gem smoke&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{heat}>Heatmap&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{oil}>Molten&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"worn-effects.tsx"}],toc:[{id:"metals",text:"Metals"},{id:"accents",text:"Accents"},{id:"set-it-once",text:"Set it once"},{id:"effects-as-a-metal",text:"Effects as a metal"}],markdown:`# Metal and colour

Four metals, any two accent colours, and three effects that every part can wear.

## Metals

\`material\` takes a name. Silver is what you get when you say nothing.

\`\`\`tsx
import { LiquidButton, LiquidTheme } from 'liquid-metal-kit';

const METALS = ['silver', 'graphite', 'chromatic', 'gold'] as const;

export default function Metals() {
  return (
    <div className="row">
      {METALS.map((metal) => (
        <LiquidTheme.Provider key={metal} value={metal}>
          <LiquidButton size="lg">{metal}</LiquidButton>
        </LiquidTheme.Provider>
      ))}
    </div>
  );
}
\`\`\`

## Accents

\`liquidMetal()\` mixes a metal of your own. The accent is one hex colour or two, and they run through it like ink.

\`\`\`tsx
import { LIQUID_ACCENTS, LiquidButton, liquidMetal } from 'liquid-metal-kit';

// Made once, outside the component, so it does not change on every render.
const MIXES = Object.entries(LIQUID_ACCENTS).map(([name, accent]) => [name, liquidMetal({ accent, accentAmount: 0.55 })] as const);

export default function Accents() {
  return (
    <div className="row">
      {MIXES.map(([name, material]) => <LiquidButton key={name} size="lg" material={material}>{name}</LiquidButton>)}
    </div>
  );
}
\`\`\`

It also takes \`accentAmount\`, \`dispersion\`, \`softness\` and \`distortion\` from 0 to 1, \`repetition\` as a number of bands, and \`speed\`, where 0 is still.

## Set it once

Wrap a page or a section in \`LiquidTheme.Provider\`. Every part inside wears that metal, and \`material\` on one part makes an exception. Create the metal outside your component, or in \`useMemo\`.

\`\`\`tsx
import { LiquidButton, LiquidTheme, liquidMetal } from 'liquid-metal-kit';

const brand = liquidMetal({ metal: 'graphite', accent: ['#19e6b1', '#5b6cff'], accentAmount: 0.45 });

export function Page() {
  return (
    <LiquidTheme.Provider value={brand}>
      <LiquidButton>Wears the brand metal</LiquidButton>
      <LiquidButton material="gold">Wears gold</LiquidButton>
    </LiquidTheme.Provider>
  );
}
\`\`\`

## Effects as a metal

[Heatmap](https://quantumkuba.github.io/liquid-metal-kit/docs/heatmap.md), [Molten](https://quantumkuba.github.io/liquid-metal-kit/docs/molten.md) and [Gem smoke](https://quantumkuba.github.io/liquid-metal-kit/docs/gem-smoke.md) can fill a logo, and they can also be worn by any part.

\`\`\`tsx
import { gemSmoke, heatmap, LiquidButton, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

export default function Worn() {
  return (
    <div className="row">
      <LiquidButton size="lg" material={smoke}>Gem smoke</LiquidButton>
      <LiquidButton size="lg" material={heat}>Heatmap</LiquidButton>
      <LiquidButton size="lg" material={oil}>Molten</LiquidButton>
    </div>
  );
}
\`\`\`
`};export{o as default};
