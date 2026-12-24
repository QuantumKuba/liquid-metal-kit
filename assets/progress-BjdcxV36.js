const o={slug:"progress",title:"Progress ring",description:"Circular progress. A bead leads the arc, then the ring closes and settles.",component:"LiquidProgress",group:"Status",also:"loader, loading, spinner, circular",blocks:[{kind:"preview",name:"progress",raw:`import { useState } from 'react';
import { LiquidButton, LiquidProgress } from 'liquid-metal-kit';

export default function Upload() {
  const [done, setDone] = useState<number | null>(0.35);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidProgress label="Upload" value={done} size={120} thickness={9}>
        <b>{done === null ? '' : \`\${Math.round(done * 100)}%\`}</b>
      </LiquidProgress>
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done === null || done >= 1 ? 0.1 : Math.min(1, done + 0.3))}>Add 30%</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(null)}>Unknown total</LiquidButton>
      </div>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidProgress } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Upload</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setDone</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">number</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-constant)"> null</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-constant)">0.35</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidProgress</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Upload"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">120</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">9</span><span style="color:var(--code-foreground)">}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">>{done </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-token-constant)"> null</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-string-expression)"> ''</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> \`</span><span style="color:var(--code-token-keyword)">\${</span><span style="color:var(--code-token-constant)">Math</span><span style="color:var(--code-token-function)">.round</span><span style="color:var(--code-foreground)">(done </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 100</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-keyword)">}</span><span style="color:var(--code-token-string-expression)">%\`</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidProgress</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">(done </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-token-constant)"> null</span><span style="color:var(--code-token-keyword)"> ||</span><span style="color:var(--code-foreground)"> done </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> 0.1</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.min</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> done </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 0.3</span><span style="color:var(--code-foreground)">))}>Add 30%&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">null</span><span style="color:var(--code-foreground)">)}>Unknown total&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"progress.tsx"},{kind:"use",yes:["Progress you can count, with the figure in the middle.","Waiting for a total you do not know yet, with <code>value={null}</code>."],no:['Narrow places. Use a <a href="/liquid-metal-kit/docs/bar/">Progress bar</a>.','Work that shows on the button itself. A <a href="/liquid-metal-kit/docs/button/">Button</a> does that when you return a promise.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidProgress } from 'liquid-metal-kit';

<LiquidProgress label="Upload" value={done / total} size={96} thickness={8}>
  <b>{Math.round((done / total) * 100)}%</b>
</LiquidProgress>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidProgress } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidProgress</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Upload"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-foreground)"> total} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">96</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">8</span><span style="color:var(--code-foreground)">}></span></span>
<span class="line"><span style="color:var(--code-foreground)">  &#x3C;</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">>{</span><span style="color:var(--code-token-constant)">Math</span><span style="color:var(--code-token-function)">.round</span><span style="color:var(--code-foreground)">((done </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-foreground)"> total) </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 100</span><span style="color:var(--code-foreground)">)}%&#x3C;/</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidProgress</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"progress.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The arc springs to its new value with a bead of metal at its head, which swells when it hurries. While the total is unknown, the arc goes round. At 1 the ring closes, the bead melts in and the metal rests.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidProgress",table:{props:[{name:"value",type:"number | null",required:!0,fallback:"",text:"0..1, or null while the total is unknown."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"size",type:"number",required:!1,fallback:"64",text:"Size of the part."},{name:"thickness",type:"number",required:!1,fallback:"5",text:"Thickness of the metal, CSS px."},{name:"track",type:"string",required:!1,fallback:"'rgba(128,132,140,.22)'",text:"Colour of the unfilled track."},{name:"children",type:"ReactNode",required:!1,fallback:"",text:"What it holds."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>progressbar</code> named by <code>label</code>, with the value as a percentage. With <code>null</code> no value is given.</li>
<li>What you put in the middle is read as ordinary text.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Progress ring

Circular progress. A bead leads the arc, then the ring closes and settles.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidProgress } from 'liquid-metal-kit';

export default function Upload() {
  const [done, setDone] = useState<number | null>(0.35);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidProgress label="Upload" value={done} size={120} thickness={9}>
        <b>{done === null ? '' : \`\${Math.round(done * 100)}%\`}</b>
      </LiquidProgress>
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done === null || done >= 1 ? 0.1 : Math.min(1, done + 0.3))}>Add 30%</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(null)}>Unknown total</LiquidButton>
      </div>
    </div>
  );
}
\`\`\`

## When to use it

- Progress you can count, with the figure in the middle.
- Waiting for a total you do not know yet, with \`value={null}\`.

Not for:

- Narrow places. Use a [Progress bar](https://quantumkuba.github.io/liquid-metal-kit/docs/bar.md).
- Work that shows on the button itself. A [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md) does that when you return a promise.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidProgress } from 'liquid-metal-kit';

<LiquidProgress label="Upload" value={done / total} size={96} thickness={8}>
  <b>{Math.round((done / total) * 100)}%</b>
</LiquidProgress>
\`\`\`

## Motion

The arc springs to its new value with a bead of metal at its head, which swells when it hurries. While the total is unknown, the arc goes round. At 1 the ring closes, the bead melts in and the metal rests.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`value\` (required) | \`number \\| null\` |  | 0..1, or null while the total is unknown. |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`size\` | \`number\` | \`64\` | Size of the part. |
| \`thickness\` | \`number\` | \`5\` | Thickness of the metal, CSS px. |
| \`track\` | \`string\` | \`'rgba(128,132,140,.22)'\` | Colour of the unfilled track. |
| \`children\` | \`ReactNode\` |  | What it holds. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidProgress\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- It is a \`progressbar\` named by \`label\`, with the value as a percentage. With \`null\` no value is given.
- What you put in the middle is read as ordinary text.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/components.tsx#L105"};export{o as default};
