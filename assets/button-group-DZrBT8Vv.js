const o={slug:"button-group",title:"Button group",description:"A few related actions in one body of metal that swells under the pointer.",component:"LiquidButtonGroup",group:"Actions",also:"segmented, toolbar, split button",blocks:[{kind:"preview",name:"button-group",raw:`import { LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator } from 'liquid-metal-kit';

export default function Edit() {
  return (
    <LiquidButtonGroup label="Edit" size="lg">
      <LiquidButtonGroupItem>Copy</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Share</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Move</LiquidButtonGroupItem>
    </LiquidButtonGroup>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButtonGroup</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButtonGroupItem</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButtonGroupSeparator } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Edit</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroup</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Edit"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">>Copy&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupSeparator</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">>Share&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupSeparator</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">>Move&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButtonGroup</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"button-group.tsx"},{kind:"use",yes:["Two to five actions on the same thing, such as copy, share and move.","Toolbars, across or down."],no:['Picking one of several. Use <a href="/liquid-metal-kit/docs/tabs/">Tabs</a>.','More actions than fit. Use a <a href="/liquid-metal-kit/docs/menu/">Menu</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator } from 'liquid-metal-kit';

<LiquidButtonGroup label="Edit">
  <LiquidButtonGroupItem onClick={copy}>Copy</LiquidButtonGroupItem>
  <LiquidButtonGroupSeparator />
  <LiquidButtonGroupItem onClick={share}>Share</LiquidButtonGroupItem>
</LiquidButtonGroup>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButtonGroup</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButtonGroupItem</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButtonGroupSeparator } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroup</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Edit"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{copy}>Copy&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupSeparator</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">  &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{share}>Share&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButtonGroupItem</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButtonGroup</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"button-group.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The rim bulges round whichever action you are on and slides along with you. Moving to it with the keyboard does the same.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidButtonGroup",table:{props:[{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"size",type:"'sm' | 'md' | 'lg' | 'xl'",required:!1,fallback:"'md'",text:"Size of the part."},{name:"radius",type:"number",required:!1,fallback:"10",text:"Corner radius, CSS px."},{name:"orientation",type:"'horizontal' | 'vertical'",required:!1,fallback:"'horizontal'",text:"Direction the actions run in."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<p><code>LiquidButtonGroupItem</code> is a plain button and takes everything a <code>button</code> does. <code>LiquidButtonGroupSeparator</code> draws the hairline between two of them.</p>
<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>group</code> with the name you give in <code>label</code>.</li>
<li>Each action is an ordinary button with its own stop for Tab.</li>
<li>Items that show only an icon need an <code>aria-label</code>.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Button group

A few related actions in one body of metal that swells under the pointer.

\`\`\`tsx
import { LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator } from 'liquid-metal-kit';

export default function Edit() {
  return (
    <LiquidButtonGroup label="Edit" size="lg">
      <LiquidButtonGroupItem>Copy</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Share</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Move</LiquidButtonGroupItem>
    </LiquidButtonGroup>
  );
}
\`\`\`

## When to use it

- Two to five actions on the same thing, such as copy, share and move.
- Toolbars, across or down.

Not for:

- Picking one of several. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).
- More actions than fit. Use a [Menu](https://quantumkuba.github.io/liquid-metal-kit/docs/menu.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator } from 'liquid-metal-kit';

<LiquidButtonGroup label="Edit">
  <LiquidButtonGroupItem onClick={copy}>Copy</LiquidButtonGroupItem>
  <LiquidButtonGroupSeparator />
  <LiquidButtonGroupItem onClick={share}>Share</LiquidButtonGroupItem>
</LiquidButtonGroup>
\`\`\`

## Motion

The rim bulges round whichever action you are on and slides along with you. Moving to it with the keyboard does the same.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`size\` | \`'sm' \\| 'md' \\| 'lg' \\| 'xl'\` | \`'md'\` | Size of the part. |
| \`radius\` | \`number\` | \`10\` | Corner radius, CSS px. |
| \`orientation\` | \`'horizontal' \\| 'vertical'\` | \`'horizontal'\` | Direction the actions run in. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidButtonGroup\` also passes on every other attribute of a \`<div>\`.

\`LiquidButtonGroupItem\` is a plain button and takes everything a \`button\` does. \`LiquidButtonGroupSeparator\` draws the hairline between two of them.

## Accessibility

- It is a \`group\` with the name you give in \`label\`.
- Each action is an ordinary button with its own stop for Tab.
- Items that show only an icon need an \`aria-label\`.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L211"};export{o as default};
