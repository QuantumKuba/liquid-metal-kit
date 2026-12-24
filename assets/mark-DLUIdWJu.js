const e={slug:"mark",title:"Mark",description:"Your logo or icon cast in metal, from its SVG path.",component:"LiquidMark",group:"Status",also:"logo, icon, SVG",blocks:[{kind:"preview",name:"mark",raw:`import { LiquidMark } from 'liquid-metal-kit';

export default function Logo() {
  return <LiquidMark path="M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z" viewBox={[64, 64]} size={150} label="Drop" />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidMark } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Logo</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidMark</span><span style="color:var(--code-token-function)"> path</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z"</span><span style="color:var(--code-token-function)"> viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span><span style="color:var(--code-token-constant)">64</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 64</span><span style="color:var(--code-foreground)">]} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">150</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Drop"</span><span style="color:var(--code-foreground)"> />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"mark.tsx"},{kind:"use",yes:["A logo in a header or on a cover.","One icon that deserves it."],no:["Every icon on a page. Use plain SVG.",'A logo as a large showpiece. Try <a href="/liquid-metal-kit/docs/molten/">Molten</a>, <a href="/liquid-metal-kit/docs/heatmap/">Heatmap</a> or <a href="/liquid-metal-kit/docs/gem-smoke/">Gem smoke</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidMark } from 'liquid-metal-kit';

<LiquidMark path="M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z" viewBox={[64, 64]} size={96} label="Drop" />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidMark } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidMark</span><span style="color:var(--code-token-function)"> path</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z"</span><span style="color:var(--code-token-function)"> viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span><span style="color:var(--code-token-constant)">64</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 64</span><span style="color:var(--code-foreground)">]} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">96</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Drop"</span><span style="color:var(--code-foreground)"> /></span></span></code></pre>`,file:"mark.tsx"},{kind:"html",html:`<h2 id="your-own-path">Your own path</h2><p>Open the SVG and copy the <code>d</code> of its <code>path</code>, and the last two numbers of its <code>viewBox</code>. If there are several paths, join them into one string with a space. Holes stay holes.</p>
<h2 id="motion">Motion</h2><p>The surface swells after a pointer that crosses it, harder when it moves faster, and rings out when it stops.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidMark",table:{props:[{name:"path",type:"string",required:!0,fallback:"",text:"SVG path data."},{name:"viewBox",type:"readonly [number, number]",required:!0,fallback:"",text:"Width and height of the path's coordinate space."},{name:"size",type:"number",required:!1,fallback:"48",text:"Rendered height, CSS px; width follows the viewBox."},{name:"flowing",type:"boolean",required:!1,fallback:"true",text:"Whether the metal flows or rests."},{name:"label",type:"string",required:!1,fallback:"",text:"Accessible name. Leave out when decorative."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"span"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>With <code>label</code> it is an image with that name. Without it, it counts as decoration.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"your-own-path",text:"Your own path"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Mark

Your logo or icon cast in metal, from its SVG path.

\`\`\`tsx
import { LiquidMark } from 'liquid-metal-kit';

export default function Logo() {
  return <LiquidMark path="M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z" viewBox={[64, 64]} size={150} label="Drop" />;
}
\`\`\`

## When to use it

- A logo in a header or on a cover.
- One icon that deserves it.

Not for:

- Every icon on a page. Use plain SVG.
- A logo as a large showpiece. Try [Molten](https://quantumkuba.github.io/liquid-metal-kit/docs/molten.md), [Heatmap](https://quantumkuba.github.io/liquid-metal-kit/docs/heatmap.md) or [Gem smoke](https://quantumkuba.github.io/liquid-metal-kit/docs/gem-smoke.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidMark } from 'liquid-metal-kit';

<LiquidMark path="M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z" viewBox={[64, 64]} size={96} label="Drop" />
\`\`\`

## Your own path

Open the SVG and copy the \`d\` of its \`path\`, and the last two numbers of its \`viewBox\`. If there are several paths, join them into one string with a space. Holes stay holes.

## Motion

The surface swells after a pointer that crosses it, harder when it moves faster, and rings out when it stops.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`path\` (required) | \`string\` |  | SVG path data. |
| \`viewBox\` (required) | \`readonly [number, number]\` |  | Width and height of the path's coordinate space. |
| \`size\` | \`number\` | \`48\` | Rendered height, CSS px; width follows the viewBox. |
| \`flowing\` | \`boolean\` | \`true\` | Whether the metal flows or rests. |
| \`label\` | \`string\` |  | Accessible name. Leave out when decorative. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidMark\` also passes on every other attribute of a \`<span>\`.

## Accessibility

- With \`label\` it is an image with that name. Without it, it counts as decoration.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/components.tsx#L427"};export{e as default};
