const e={slug:"carousel",title:"Carousel",description:"Slides you drag, flick or step through, with a marker that stretches from dot to dot.",component:"LiquidCarousel",group:"Moving around",also:"slider, gallery, slideshow, swipe",blocks:[{kind:"preview",name:"carousel",raw:`import { LiquidCard, LiquidCarousel } from 'liquid-metal-kit';

const NOTES = ['Mercury is liquid at room temperature.', 'Gallium melts in your hand.', 'Gold can be beaten until light shines through.', 'Silver reflects light better than any other metal.'];

export default function Notes() {
  return (
    <LiquidCarousel label="Notes on metal" interval={3500} style={{ width: '100%' }}>
      {NOTES.map((note) => <LiquidCard key={note} style={{ height: 130, fontSize: 18 }}>{note}</LiquidCard>)}
    </LiquidCarousel>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCard</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidCarousel } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> NOTES</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Mercury is liquid at room temperature.'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Gallium melts in your hand.'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Gold can be beaten until light shines through.'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Silver reflects light better than any other metal.'</span><span style="color:var(--code-foreground)">];</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Notes</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCarousel</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Notes on metal"</span><span style="color:var(--code-token-function)"> interval</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">3500</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {</span><span style="color:var(--code-token-constant)">NOTES</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">((note) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{note} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 130</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 18</span><span style="color:var(--code-foreground)"> }}>{note}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">>)}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCarousel</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"carousel.tsx"},{kind:"use",yes:["A handful of equals to browse, such as quotes or pictures."],no:["Anything that must be seen. Most people look at the first slide only.",'Comparing things side by side. Use a grid of <a href="/liquid-metal-kit/docs/card/">Cards</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidCarousel, LiquidCard } from 'liquid-metal-kit';

<LiquidCarousel label="Quotes" slideSize="min(78%, 380px)" interval={4000}>
  {quotes.map((quote) => <LiquidCard key={quote}>{quote}</LiquidCard>)}
</LiquidCarousel>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCarousel</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidCard } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidCarousel</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Quotes"</span><span style="color:var(--code-token-function)"> slideSize</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"min(78%, 380px)"</span><span style="color:var(--code-token-function)"> interval</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">4000</span><span style="color:var(--code-foreground)">}></span></span>
<span class="line"><span style="color:var(--code-foreground)">  {</span><span style="color:var(--code-token-constant)">quotes</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">((quote) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{quote}>{quote}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">>)}</span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCarousel</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"carousel.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>Slides shrink and fade a little as they leave the middle. The marker under them is a drop that follows the drag exactly, with a tail that catches up.</p>
<h2 id="playing-by-itself">Playing by itself</h2><p>With <code>interval</code> it gets a play button. It never starts by itself, and it stops as soon as someone takes over.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidCarousel",table:{props:[{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"children",type:"ReactNode[]",required:!0,fallback:"",text:"What it holds."},{name:"slideSize",type:"string",required:!1,fallback:"'min(72%, 320px)'",text:"Width of a slide, any CSS length."},{name:"interval",type:"number",required:!1,fallback:"",text:"ms between slides. Adds a play button."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"element"}},{kind:"html",html:`<p><code>children</code> has to be a list, one entry for each slide.</p>
<h2 id="accessibility">Accessibility</h2><ul>
<li>It is announced as a carousel, and each slide as its number of the total.</li>
<li>Arrow keys step through it, and so do the buttons and the dots.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"playing-by-itself",text:"Playing by itself"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Carousel

Slides you drag, flick or step through, with a marker that stretches from dot to dot.

\`\`\`tsx
import { LiquidCard, LiquidCarousel } from 'liquid-metal-kit';

const NOTES = ['Mercury is liquid at room temperature.', 'Gallium melts in your hand.', 'Gold can be beaten until light shines through.', 'Silver reflects light better than any other metal.'];

export default function Notes() {
  return (
    <LiquidCarousel label="Notes on metal" interval={3500} style={{ width: '100%' }}>
      {NOTES.map((note) => <LiquidCard key={note} style={{ height: 130, fontSize: 18 }}>{note}</LiquidCard>)}
    </LiquidCarousel>
  );
}
\`\`\`

## When to use it

- A handful of equals to browse, such as quotes or pictures.

Not for:

- Anything that must be seen. Most people look at the first slide only.
- Comparing things side by side. Use a grid of [Cards](https://quantumkuba.github.io/liquid-metal-kit/docs/card.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidCarousel, LiquidCard } from 'liquid-metal-kit';

<LiquidCarousel label="Quotes" slideSize="min(78%, 380px)" interval={4000}>
  {quotes.map((quote) => <LiquidCard key={quote}>{quote}</LiquidCard>)}
</LiquidCarousel>
\`\`\`

## Motion

Slides shrink and fade a little as they leave the middle. The marker under them is a drop that follows the drag exactly, with a tail that catches up.

## Playing by itself

With \`interval\` it gets a play button. It never starts by itself, and it stops as soon as someone takes over.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`children\` (required) | \`ReactNode[]\` |  | What it holds. |
| \`slideSize\` | \`string\` | \`'min(72%, 320px)'\` | Width of a slide, any CSS length. |
| \`interval\` | \`number\` |  | ms between slides. Adds a play button. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidCarousel\` also passes on every other attribute of its element.

\`children\` has to be a list, one entry for each slide.

## Accessibility

- It is announced as a carousel, and each slide as its number of the total.
- Arrow keys step through it, and so do the buttons and the dots.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L632"};export{e as default};
