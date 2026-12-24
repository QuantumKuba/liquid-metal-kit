const e={slug:"card",title:"Card",description:"A pane with a metal rim that leans to the pointer, and a light that follows it.",component:"LiquidCard",group:"Surfaces",also:"panel, tile, box, container",blocks:[{kind:"preview",name:"card",raw:`import { LiquidCard } from 'liquid-metal-kit';

export default function Plan() {
  return (
    <LiquidCard style={{ width: 'min(340px, 100%)' }}>
      <h3>Studio</h3>
      <p>Unlimited projects, five people, and every metal.</p>
    </LiquidCard>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCard } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Plan</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(340px, 100%)'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Studio&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>Unlimited projects, five people, and every metal.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"card.tsx"},{kind:"use",yes:["One thing that should stand out, such as a plan or a result.","A form that is the point of the page."],no:["Every box on a page. Metal round everything stands out nowhere.",'A frame without a panel behind it. Use a <a href="/liquid-metal-kit/docs/ring/">Ring</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidCard } from 'liquid-metal-kit';

<LiquidCard><h3>Card title</h3><p>The rim leans to the pointer.</p></LiquidCard>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCard } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Card title&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>The rim leans to the pointer.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"card.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>Near the edge the rim leans towards the pointer and springs back when it leaves. A soft light inside follows the pointer.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidCard",table:{props:[{name:"children",type:"ReactNode",required:!1,fallback:"",text:"What it holds."},{name:"flowing",type:"boolean",required:!1,fallback:"",text:"true flows; false slows to rest over about a second, then uses no frames."},{name:"thickness",type:"number",required:!1,fallback:"",text:"Thickness of the metal, CSS px."},{name:"radius",type:"number",required:!1,fallback:"14",text:"Corner radius, CSS px. Use a large number for a pill or circle."},{name:"interactive",type:"boolean",required:!1,fallback:"",text:"The rim yields to the pointer and springs back."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<p>These are the props of a <a href="/liquid-metal-kit/docs/ring/">Ring</a>. For a card, <code>radius</code> starts at 14.</p>
<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a plain box and adds nothing for a screen reader. Use headings inside it as you would anywhere.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Card

A pane with a metal rim that leans to the pointer, and a light that follows it.

\`\`\`tsx
import { LiquidCard } from 'liquid-metal-kit';

export default function Plan() {
  return (
    <LiquidCard style={{ width: 'min(340px, 100%)' }}>
      <h3>Studio</h3>
      <p>Unlimited projects, five people, and every metal.</p>
    </LiquidCard>
  );
}
\`\`\`

## When to use it

- One thing that should stand out, such as a plan or a result.
- A form that is the point of the page.

Not for:

- Every box on a page. Metal round everything stands out nowhere.
- A frame without a panel behind it. Use a [Ring](https://quantumkuba.github.io/liquid-metal-kit/docs/ring.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidCard } from 'liquid-metal-kit';

<LiquidCard><h3>Card title</h3><p>The rim leans to the pointer.</p></LiquidCard>
\`\`\`

## Motion

Near the edge the rim leans towards the pointer and springs back when it leaves. A soft light inside follows the pointer.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` | \`ReactNode\` |  | What it holds. |
| \`flowing\` | \`boolean\` |  | true flows; false slows to rest over about a second, then uses no frames. |
| \`thickness\` | \`number\` |  | Thickness of the metal, CSS px. |
| \`radius\` | \`number\` | \`14\` | Corner radius, CSS px. Use a large number for a pill or circle. |
| \`interactive\` | \`boolean\` |  | The rim yields to the pointer and springs back. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidCard\` also passes on every other attribute of a \`<div>\`.

These are the props of a [Ring](https://quantumkuba.github.io/liquid-metal-kit/docs/ring.md). For a card, \`radius\` starts at 14.

## Accessibility

- It is a plain box and adds nothing for a screen reader. Use headings inside it as you would anywhere.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L288"};export{e as default};
