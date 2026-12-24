const e={slug:"drops",title:"Drops",description:"Loose metal that wanders, joins and splits, for empty and waiting moments.",component:"LiquidDrops",group:"Status",also:"blob, metaballs, empty state, loading",blocks:[{kind:"preview",name:"drops",raw:`import { useState } from 'react';
import { LiquidButton, LiquidDrops } from 'liquid-metal-kit';

export default function Waiting() {
  const [active, setActive] = useState(true);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidDrops active={active} style={{ width: '100%', height: 220 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setActive(!active)}>{active ? 'Gather them' : 'Let them roam'}</LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDrops } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Waiting</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">active</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setActive</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrops</span><span style="color:var(--code-token-function)"> active</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{active} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 220</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setActive</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">active)}>{active </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'Gather them'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Let them roam'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"drops.tsx"},{kind:"use",yes:["An empty page, before there is anything to show.","A long wait, where a ring would feel small."],no:["Waiting inside a button or a field. They show it themselves.","A background behind text. The drops pass under the words and make them hard to read."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidDrops } from 'liquid-metal-kit';

<LiquidDrops active={busy} style={{ height: 200 }} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDrops } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrops</span><span style="color:var(--code-token-function)"> active</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{busy} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 200</span><span style="color:var(--code-foreground)"> }} /></span></span></code></pre>`,file:"drops.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The drops circle each other, join when they touch and pull apart again. They follow the pointer, and a press scatters them. With <code>active={false}</code> they gather into one drop that comes to rest.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidDrops",table:{props:[{name:"count",type:"number",required:!1,fallback:"6",text:"Number of drops, 1..9."},{name:"active",type:"boolean",required:!1,fallback:"true",text:"true keeps them roaming; false gathers them into one drop that rests."},{name:"interactive",type:"boolean",required:!1,fallback:"true",text:"Drops follow the pointer and scatter on press."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<p>It needs a height.</p>
<h2 id="accessibility">Accessibility</h2><ul>
<li>The drops are decoration and hidden from screen readers. Say in words what is being waited for.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Drops

Loose metal that wanders, joins and splits, for empty and waiting moments.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidDrops } from 'liquid-metal-kit';

export default function Waiting() {
  const [active, setActive] = useState(true);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidDrops active={active} style={{ width: '100%', height: 220 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setActive(!active)}>{active ? 'Gather them' : 'Let them roam'}</LiquidButton>
    </div>
  );
}
\`\`\`

## When to use it

- An empty page, before there is anything to show.
- A long wait, where a ring would feel small.

Not for:

- Waiting inside a button or a field. They show it themselves.
- A background behind text. The drops pass under the words and make them hard to read.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidDrops } from 'liquid-metal-kit';

<LiquidDrops active={busy} style={{ height: 200 }} />
\`\`\`

## Motion

The drops circle each other, join when they touch and pull apart again. They follow the pointer, and a press scatters them. With \`active={false}\` they gather into one drop that comes to rest.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`count\` | \`number\` | \`6\` | Number of drops, 1..9. |
| \`active\` | \`boolean\` | \`true\` | true keeps them roaming; false gathers them into one drop that rests. |
| \`interactive\` | \`boolean\` | \`true\` | Drops follow the pointer and scatter on press. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidDrops\` also passes on every other attribute of a \`<div>\`.

It needs a height.

## Accessibility

- The drops are decoration and hidden from screen readers. Say in words what is being waited for.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/components.tsx#L334"};export{e as default};
