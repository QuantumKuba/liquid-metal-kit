const o={slug:"bar",title:"Progress bar",description:"Linear progress. A jump throws a droplet ahead, and the bar catches up with it.",component:"LiquidBar",group:"Status",also:"progress bar, loader, loading, upload",blocks:[{kind:"preview",name:"bar",raw:`import { useState } from 'react';
import { LiquidBar, LiquidButton } from 'liquid-metal-kit';

export default function Download() {
  const [done, setDone] = useState(0.3);
  return (
    <div className="col" style={{ width: 'min(400px, 100%)' }}>
      <LiquidBar label="Download" value={done} height={12} />
      <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0.05 : Math.min(1, done + 0.32))} style={{ alignSelf: 'center' }}>Jump ahead</LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidBar</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Download</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setDone</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">0.3</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(400px, 100%)'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidBar</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Download"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done} </span><span style="color:var(--code-token-function)">height</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">12</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">(done </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> 0.05</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.min</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> done </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 0.32</span><span style="color:var(--code-foreground)">))} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignSelf</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}>Jump ahead&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"bar.tsx"},{kind:"use",yes:["Downloads, uploads and steps, across the width of what they belong to."],no:['An unknown total. Use a <a href="/liquid-metal-kit/docs/progress/">Progress ring</a> with <code>value={null}</code>.','A value people can change. Use a <a href="/liquid-metal-kit/docs/slider/">Slider</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidBar } from 'liquid-metal-kit';

<LiquidBar label="Upload" value={done / total} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidBar } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidBar</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Upload"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-foreground)"> total} /></span></span></code></pre>`,file:"bar.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>Small steps move the end smoothly. A big step throws a droplet to the new place, joined to the bar by a thread, and the bar runs after it and swallows it.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidBar",table:{props:[{name:"value",type:"number",required:!0,fallback:"",text:"0..1"},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"height",type:"number",required:!1,fallback:"8",text:"Height, CSS px."},{name:"track",type:"string",required:!1,fallback:"'rgba(128,132,140,.22)'",text:"Colour of the unfilled track."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>progressbar</code> named by <code>label</code>, with the value as a percentage.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Progress bar

Linear progress. A jump throws a droplet ahead, and the bar catches up with it.

\`\`\`tsx
import { useState } from 'react';
import { LiquidBar, LiquidButton } from 'liquid-metal-kit';

export default function Download() {
  const [done, setDone] = useState(0.3);
  return (
    <div className="col" style={{ width: 'min(400px, 100%)' }}>
      <LiquidBar label="Download" value={done} height={12} />
      <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0.05 : Math.min(1, done + 0.32))} style={{ alignSelf: 'center' }}>Jump ahead</LiquidButton>
    </div>
  );
}
\`\`\`

## When to use it

- Downloads, uploads and steps, across the width of what they belong to.

Not for:

- An unknown total. Use a [Progress ring](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md) with \`value={null}\`.
- A value people can change. Use a [Slider](https://quantumkuba.github.io/liquid-metal-kit/docs/slider.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidBar } from 'liquid-metal-kit';

<LiquidBar label="Upload" value={done / total} />
\`\`\`

## Motion

Small steps move the end smoothly. A big step throws a droplet to the new place, joined to the bar by a thread, and the bar runs after it and swallows it.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`value\` (required) | \`number\` |  | 0..1 |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`height\` | \`number\` | \`8\` | Height, CSS px. |
| \`track\` | \`string\` | \`'rgba(128,132,140,.22)'\` | Colour of the unfilled track. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidBar\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- It is a \`progressbar\` named by \`label\`, with the value as a percentage.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/components.tsx#L163"};export{o as default};
