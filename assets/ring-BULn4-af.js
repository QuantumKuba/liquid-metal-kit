const n={slug:"ring",title:"Ring",description:"A metal rim round anything, which flows while something is happening and rests when it is done.",component:"LiquidRing",group:"Surfaces",also:"border, outline, frame, focus",blocks:[{kind:"preview",name:"ring",raw:`import { useState } from 'react';
import { LiquidButton, LiquidRing } from 'liquid-metal-kit';

export default function Reading() {
  const [busy, setBusy] = useState(true);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidRing flowing={busy} thickness={2} radius={12} style={{ padding: '18px 24px' }}>
        {busy ? 'Reading the file' : 'The file is ready'}
      </LiquidRing>
      <LiquidButton variant="outline" size="sm" onClick={() => setBusy(!busy)}>{busy ? 'Finish' : 'Start again'}</LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidRing } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Reading</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">busy</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setBusy</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidRing</span><span style="color:var(--code-token-function)"> flowing</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{busy} </span><span style="color:var(--code-token-function)">thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">2</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">12</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ padding</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '18px 24px'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        {busy </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'Reading the file'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'The file is ready'</span><span style="color:var(--code-foreground)">}</span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidRing</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setBusy</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">busy)}>{busy </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'Finish'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Start again'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"ring.tsx"},{kind:"use",yes:["Showing that something is working, round the thing itself.","Framing a picture, an avatar or a player."],no:['Progress you can measure. Use a <a href="/liquid-metal-kit/docs/progress/">Progress ring</a>.','A pane with a background. Use a <a href="/liquid-metal-kit/docs/card/">Card</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidRing } from 'liquid-metal-kit';

<LiquidRing flowing={busy} radius={12} thickness={2} style={{ padding: 20 }}>Reading the file</LiquidRing>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidRing } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidRing</span><span style="color:var(--code-token-function)"> flowing</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{busy} </span><span style="color:var(--code-token-function)">radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">12</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">2</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ padding</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 20</span><span style="color:var(--code-foreground)"> }}>Reading the file&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidRing</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"ring.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>With <code>flowing</code> the metal streams round the rim. Set it to <code>false</code> and it slows to rest over about a second, after which it costs nothing. The rim dents towards the pointer unless <code>interactive</code> is off.</p>
<p>For a circle, give <code>radius</code> a large number.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidRing",table:{props:[{name:"children",type:"ReactNode",required:!1,fallback:"",text:"What it holds."},{name:"flowing",type:"boolean",required:!1,fallback:"true",text:"true flows; false slows to rest over about a second, then uses no frames."},{name:"thickness",type:"number",required:!1,fallback:"1.5",text:"Thickness of the metal, CSS px."},{name:"radius",type:"number",required:!1,fallback:"8",text:"Corner radius, CSS px. Use a large number for a pill or circle."},{name:"interactive",type:"boolean",required:!1,fallback:"true",text:"The rim yields to the pointer and springs back."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>The rim is decoration. If it means that something is busy, say so in words as well.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Ring

A metal rim round anything, which flows while something is happening and rests when it is done.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidRing } from 'liquid-metal-kit';

export default function Reading() {
  const [busy, setBusy] = useState(true);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidRing flowing={busy} thickness={2} radius={12} style={{ padding: '18px 24px' }}>
        {busy ? 'Reading the file' : 'The file is ready'}
      </LiquidRing>
      <LiquidButton variant="outline" size="sm" onClick={() => setBusy(!busy)}>{busy ? 'Finish' : 'Start again'}</LiquidButton>
    </div>
  );
}
\`\`\`

## When to use it

- Showing that something is working, round the thing itself.
- Framing a picture, an avatar or a player.

Not for:

- Progress you can measure. Use a [Progress ring](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md).
- A pane with a background. Use a [Card](https://quantumkuba.github.io/liquid-metal-kit/docs/card.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidRing } from 'liquid-metal-kit';

<LiquidRing flowing={busy} radius={12} thickness={2} style={{ padding: 20 }}>Reading the file</LiquidRing>
\`\`\`

## Motion

With \`flowing\` the metal streams round the rim. Set it to \`false\` and it slows to rest over about a second, after which it costs nothing. The rim dents towards the pointer unless \`interactive\` is off.

For a circle, give \`radius\` a large number.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` | \`ReactNode\` |  | What it holds. |
| \`flowing\` | \`boolean\` | \`true\` | true flows; false slows to rest over about a second, then uses no frames. |
| \`thickness\` | \`number\` | \`1.5\` | Thickness of the metal, CSS px. |
| \`radius\` | \`number\` | \`8\` | Corner radius, CSS px. Use a large number for a pill or circle. |
| \`interactive\` | \`boolean\` | \`true\` | The rim yields to the pointer and springs back. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidRing\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- The rim is decoration. If it means that something is busy, say so in words as well.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/components.tsx#L40"};export{n as default};
