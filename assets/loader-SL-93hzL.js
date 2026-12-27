const o={slug:"loader",title:"Loader",description:"Waiting with no number to show. Metal that keeps running, joining and parting.",component:"LiquidLoader",group:"Status",also:"spinner, loading, busy, indeterminate, dots",blocks:[{kind:"preview",name:"loader",raw:`import { LiquidLoader } from 'liquid-metal-kit';

export default function Waiting() {
  return (
    <div className="row" style={{ gap: 72 }}>
      <LiquidLoader label="Loading your library" size={56} />
      <LiquidLoader label="Sending" variant="beads" size={56} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidLoader } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Waiting</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 72</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading your library"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">56</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Sending"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"beads"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">56</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"loader.tsx"},{kind:"use",yes:["A wait whose length is not known.","Beside the words that say what is being waited for."],no:['A wait with a known total. Use a <a href="/liquid-metal-kit/docs/vessel/">Vessel</a>, <a href="/liquid-metal-kit/docs/digits/">Digits</a>, <a href="/liquid-metal-kit/docs/progress/">Progress</a> or a <a href="/liquid-metal-kit/docs/bar/">Bar</a>.','Inside a button. <a href="/liquid-metal-kit/docs/button/">Button</a> shows by itself that it is busy.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidLoader } from 'liquid-metal-kit';

<LiquidLoader label="Loading your library" />
<LiquidLoader label="Sending" variant="beads" size={28} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidLoader } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading your library"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Sending"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"beads"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">28</span><span style="color:var(--code-foreground)">} /></span></span></code></pre>`,file:"loader.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p><code>orbit</code> is a comet: a head of metal runs round a figure of eight and six smaller beads follow it, joined into one tail that crosses itself in the middle. <code>beads</code> is three drops in a row that pass a swell along, each rising and stretching in turn and touching its neighbour as it comes down.</p>
<h2 id="sizes">Sizes</h2><p><code>size</code> is the height in pixels, from a line of text to the middle of a page.</p>
`},{kind:"preview",name:"loader-sizes",raw:`import { LiquidLoader } from 'liquid-metal-kit';

// From the size of a line of text to the size of a page, each in a metal of its own.
export default function Sizes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" size={20} />
        <LiquidLoader label="Loading" size={36} material="gold" />
        <LiquidLoader label="Loading" size={72} material="chromatic" />
      </div>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" variant="beads" size={20} />
        <LiquidLoader label="Loading" variant="beads" size={36} material="gold" />
        <LiquidLoader label="Loading" variant="beads" size={72} material="chromatic" />
      </div>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidLoader } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// From the size of a line of text to the size of a page, each in a metal of its own.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Sizes</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 28</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 40</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">20</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">36</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 40</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"beads"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">20</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"beads"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">36</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"beads"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"loader-sizes.tsx"},{kind:"html",html:'<h2 id="beside-words">Beside words</h2>'},{kind:"preview",name:"loader-inline",raw:`import { LiquidCard, LiquidLoader } from 'liquid-metal-kit';

// Beside the words that say what is being waited for.
export default function Inline() {
  return (
    <LiquidCard style={{ width: 'min(340px, 100%)' }}>
      <div className="row apart">
        <div><h3>Reading 214 pages</h3><p>This takes about a minute.</p></div>
        <LiquidLoader label="Reading" variant="beads" size={30} />
      </div>
    </LiquidCard>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCard</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidLoader } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Beside the words that say what is being waited for.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Inline</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(340px, 100%)'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row apart"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Reading 214 pages&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>This takes about a minute.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidLoader</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Reading"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"beads"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">30</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"loader-inline.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidLoader",table:{props:[{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name: what is being waited for."},{name:"variant",type:"'orbit' | 'beads'",required:!1,fallback:"'orbit'",text:"`orbit` runs a comet of metal round a figure of eight. `beads` passes a swell along a row of three."},{name:"size",type:"number",required:!1,fallback:"40",text:"Height, CSS px. The width follows."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>progressbar</code> with no value, named by <code>label</code>, and marked busy.</li>
<li>With reduced motion the metal holds still. Keep the words that say what is happening.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"sizes",text:"Sizes"},{id:"beside-words",text:"Beside words"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Loader

Waiting with no number to show. Metal that keeps running, joining and parting.

\`\`\`tsx
import { LiquidLoader } from 'liquid-metal-kit';

export default function Waiting() {
  return (
    <div className="row" style={{ gap: 72 }}>
      <LiquidLoader label="Loading your library" size={56} />
      <LiquidLoader label="Sending" variant="beads" size={56} />
    </div>
  );
}
\`\`\`

## When to use it

- A wait whose length is not known.
- Beside the words that say what is being waited for.

Not for:

- A wait with a known total. Use a [Vessel](https://quantumkuba.github.io/liquid-metal-kit/docs/vessel.md), [Digits](https://quantumkuba.github.io/liquid-metal-kit/docs/digits.md), [Progress](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md) or a [Bar](https://quantumkuba.github.io/liquid-metal-kit/docs/bar.md).
- Inside a button. [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md) shows by itself that it is busy.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidLoader } from 'liquid-metal-kit';

<LiquidLoader label="Loading your library" />
<LiquidLoader label="Sending" variant="beads" size={28} />
\`\`\`

## Motion

\`orbit\` is a comet: a head of metal runs round a figure of eight and six smaller beads follow it, joined into one tail that crosses itself in the middle. \`beads\` is three drops in a row that pass a swell along, each rising and stretching in turn and touching its neighbour as it comes down.

## Sizes

\`size\` is the height in pixels, from a line of text to the middle of a page.

\`\`\`tsx
import { LiquidLoader } from 'liquid-metal-kit';

// From the size of a line of text to the size of a page, each in a metal of its own.
export default function Sizes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" size={20} />
        <LiquidLoader label="Loading" size={36} material="gold" />
        <LiquidLoader label="Loading" size={72} material="chromatic" />
      </div>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" variant="beads" size={20} />
        <LiquidLoader label="Loading" variant="beads" size={36} material="gold" />
        <LiquidLoader label="Loading" variant="beads" size={72} material="chromatic" />
      </div>
    </div>
  );
}
\`\`\`

## Beside words

\`\`\`tsx
import { LiquidCard, LiquidLoader } from 'liquid-metal-kit';

// Beside the words that say what is being waited for.
export default function Inline() {
  return (
    <LiquidCard style={{ width: 'min(340px, 100%)' }}>
      <div className="row apart">
        <div><h3>Reading 214 pages</h3><p>This takes about a minute.</p></div>
        <LiquidLoader label="Reading" variant="beads" size={30} />
      </div>
    </LiquidCard>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`label\` (required) | \`string\` |  | Accessible name: what is being waited for. |
| \`variant\` | \`'orbit' \\| 'beads'\` | \`'orbit'\` | \`orbit\` runs a comet of metal round a figure of eight. \`beads\` passes a swell along a row of three. |
| \`size\` | \`number\` | \`40\` | Height, CSS px. The width follows. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidLoader\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- It is a \`progressbar\` with no value, named by \`label\`, and marked busy.
- With reduced motion the metal holds still. Keep the words that say what is happening.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/loaders.tsx#L24"};export{o as default};
