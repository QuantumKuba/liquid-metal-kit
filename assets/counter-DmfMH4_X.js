const o={slug:"counter",title:"Counter",description:"A number whose digits roll to their new value.",component:"LiquidCounter",group:"Status",also:"stepper, number input, quantity, spinner, increment",blocks:[{kind:"preview",name:"counter",raw:`import { useState } from 'react';
import { LiquidButton, LiquidCounter } from 'liquid-metal-kit';

export default function Total() {
  const [total, setTotal] = useState(1284.5);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidCounter value={total} format={{ style: 'currency', currency: 'EUR' }} style={{ fontSize: 44, fontWeight: 600 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setTotal(total + 137.25)}>Add one more</LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidCounter } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Total</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">total</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setTotal</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1284.5</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCounter</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{total} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'currency'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> currency</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'EUR'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 44</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> fontWeight</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 600</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setTotal</span><span style="color:var(--code-foreground)">(total </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 137.25</span><span style="color:var(--code-foreground)">)}>Add one more&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"counter.tsx"},{kind:"use",yes:["Totals, prices and scores that change while you watch."],no:["Numbers that never change. Write them as text.","Values that change many times a second. The digits never come to rest."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidCounter } from 'liquid-metal-kit';

<LiquidCounter value={amount} format={{ style: 'currency', currency: 'EUR' }} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCounter } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidCounter</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{amount} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'currency'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> currency</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'EUR'</span><span style="color:var(--code-foreground)"> }} /></span></span></code></pre>`,file:"counter.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>Each digit is a small wheel. The ones stay in their place when the number grows longer, so only what changed moves. It has no metal of its own and takes the colour and size of the text around it.</p>
<h2 id="writing-numbers">Writing numbers</h2><p><code>format</code> takes the options of <code>Intl.NumberFormat</code>, so currencies, percentages and units work. <code>locales</code> decides on commas and points.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidCounter",table:{props:[{name:"value",type:"number",required:!0,fallback:"",text:"The current value."},{name:"format",type:"Intl.NumberFormatOptions",required:!1,fallback:"",text:"How the number is written, as options of `Intl.NumberFormat`."},{name:"locales",type:"Intl.LocalesArgument",required:!1,fallback:"'en-US'",text:"Language the number is written in."}],rest:"span"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>A screen reader gets the whole number, not the digits.</li>
<li>It is not announced when it changes. Wrap it in <code>aria-live=&quot;polite&quot;</code> if it should be.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"writing-numbers",text:"Writing numbers"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Counter

A number whose digits roll to their new value.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidCounter } from 'liquid-metal-kit';

export default function Total() {
  const [total, setTotal] = useState(1284.5);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidCounter value={total} format={{ style: 'currency', currency: 'EUR' }} style={{ fontSize: 44, fontWeight: 600 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setTotal(total + 137.25)}>Add one more</LiquidButton>
    </div>
  );
}
\`\`\`

## When to use it

- Totals, prices and scores that change while you watch.

Not for:

- Numbers that never change. Write them as text.
- Values that change many times a second. The digits never come to rest.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidCounter } from 'liquid-metal-kit';

<LiquidCounter value={amount} format={{ style: 'currency', currency: 'EUR' }} />
\`\`\`

## Motion

Each digit is a small wheel. The ones stay in their place when the number grows longer, so only what changed moves. It has no metal of its own and takes the colour and size of the text around it.

## Writing numbers

\`format\` takes the options of \`Intl.NumberFormat\`, so currencies, percentages and units work. \`locales\` decides on commas and points.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`value\` (required) | \`number\` |  | The current value. |
| \`format\` | \`Intl.NumberFormatOptions\` |  | How the number is written, as options of \`Intl.NumberFormat\`. |
| \`locales\` | \`Intl.LocalesArgument\` | \`'en-US'\` | Language the number is written in. |

\`LiquidCounter\` also passes on every other attribute of a \`<span>\`.

## Accessibility

- A screen reader gets the whole number, not the digits.
- It is not announced when it changes. Wrap it in \`aria-live="polite"\` if it should be.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L314"};export{o as default};
