const e={slug:"badge",title:"Badge",description:"A small label in metal. Longer news can run through it.",component:"LiquidBadge",group:"Status",also:"tag, chip, pill, label, status",blocks:[{kind:"preview",name:"badge",raw:`import { LiquidBadge } from 'liquid-metal-kit';

export default function Badges() {
  return (
    <div className="row">
      <LiquidBadge>New</LiquidBadge>
      <LiquidBadge variant="solid">Verified</LiquidBadge>
      <LiquidBadge run>Version 2 is out, with six new waves</LiquidBadge>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidBadge } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Badges</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-foreground)">>New&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"solid"</span><span style="color:var(--code-foreground)">>Verified&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-token-function)"> run</span><span style="color:var(--code-foreground)">>Version 2 is out, with six new waves&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"badge.tsx"},{kind:"use",yes:["A state or a kind, in one or two words.","A line of news at the top of a page, with <code>run</code>."],no:['Something to press. Use a <a href="/liquid-metal-kit/docs/button/">Button</a>.','A number that changes. Use a <a href="/liquid-metal-kit/docs/counter/">Counter</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidBadge } from 'liquid-metal-kit';

<LiquidBadge variant="solid">Verified</LiquidBadge>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidBadge } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"solid"</span><span style="color:var(--code-foreground)">>Verified&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidBadge</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"badge.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The metal flows slowly. With <code>run</code>, the text passes through and holds still under the pointer.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidBadge",table:{props:[{name:"children",type:"ReactNode",required:!0,fallback:"",text:"What it holds."},{name:"run",type:"boolean",required:!1,fallback:"false",text:"The text runs through the badge. It holds still under the pointer."},{name:"seconds",type:"number",required:!1,fallback:"9",text:"Seconds for one pass."},{name:"variant",type:"'solid' | 'outline'",required:!1,fallback:"'outline'",text:"`solid` metal, or a metal `outline`."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"span"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is plain text to a screen reader. Text that runs is read once.</li>
<li>With reduced motion, running text stands still.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Badge

A small label in metal. Longer news can run through it.

\`\`\`tsx
import { LiquidBadge } from 'liquid-metal-kit';

export default function Badges() {
  return (
    <div className="row">
      <LiquidBadge>New</LiquidBadge>
      <LiquidBadge variant="solid">Verified</LiquidBadge>
      <LiquidBadge run>Version 2 is out, with six new waves</LiquidBadge>
    </div>
  );
}
\`\`\`

## When to use it

- A state or a kind, in one or two words.
- A line of news at the top of a page, with \`run\`.

Not for:

- Something to press. Use a [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md).
- A number that changes. Use a [Counter](https://quantumkuba.github.io/liquid-metal-kit/docs/counter.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidBadge } from 'liquid-metal-kit';

<LiquidBadge variant="solid">Verified</LiquidBadge>
\`\`\`

## Motion

The metal flows slowly. With \`run\`, the text passes through and holds still under the pointer.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` (required) | \`ReactNode\` |  | What it holds. |
| \`run\` | \`boolean\` | \`false\` | The text runs through the badge. It holds still under the pointer. |
| \`seconds\` | \`number\` | \`9\` | Seconds for one pass. |
| \`variant\` | \`'solid' \\| 'outline'\` | \`'outline'\` | \`solid\` metal, or a metal \`outline\`. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidBadge\` also passes on every other attribute of a \`<span>\`.

## Accessibility

- It is plain text to a screen reader. Text that runs is read once.
- With reduced motion, running text stands still.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L267"};export{e as default};
