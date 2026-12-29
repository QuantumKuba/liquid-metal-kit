const o={slug:"trail",title:"Trail",description:"A drop of metal that follows the pointer across its box and draws a tail of beads after it.",component:"LiquidTrail",group:"Droplets",also:"cursor, follow, pointer, droplets, comet",blocks:[{kind:"preview",name:"trail",raw:`import { LiquidTrail } from 'liquid-metal-kit';

export default function Follow() {
  return (
    <LiquidTrail style={{ width: '100%', height: 260, borderRadius: 12 }}>
      <p style={{ position: 'absolute', inset: 'auto 0 14px', textAlign: 'center' }}>Move the pointer across</p>
    </LiquidTrail>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTrail } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Follow</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTrail</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 260</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> borderRadius</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 12</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ position</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'absolute'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> inset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'auto 0 14px'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> textAlign</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}>Move the pointer across&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidTrail</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"trail.tsx"},{kind:"use",yes:["A hero or an empty area that should answer the pointer.","A playful surface people are meant to explore."],no:["Over text or controls people need to use. The metal passes over what the box holds.","Touch-only screens as the only content. It follows a finger while it drags, and rests otherwise."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidTrail } from 'liquid-metal-kit';

<LiquidTrail style={{ height: 240 }} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTrail } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidTrail</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 240</span><span style="color:var(--code-foreground)"> }} /></span></span></code></pre>`,file:"trail.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The leading drop keeps up with the pointer. Each bead behind runs after the one in front of it, a little slower and a little smaller, so quick moves draw a long tail and slow ones keep it short. When the pointer leaves, the beads catch up and rest as one drop where it left.</p>
<p>It needs a height. A finger inside the box moves the drop and not the page. If the box fills most of a phone screen, give it <code>style={{ touchAction: &#39;pan-y&#39; }}</code>, so that a swipe up or down still scrolls.</p>
<h2 id="tails">Tails</h2><p><code>count</code> is how many beads, <code>size</code> the width of the first.</p>
`},{kind:"preview",name:"trail-sizes",raw:`import { LiquidTrail } from 'liquid-metal-kit';

// A long fine tail, and a short heavy one.
export default function Tails() {
  return (
    <div className="row" style={{ width: '100%', gap: 16 }}>
      <LiquidTrail count={12} size={16} material="chromatic" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
      <LiquidTrail count={3} size={44} material="gold" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTrail } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// A long fine tail, and a short heavy one.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Tails</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTrail</span><span style="color:var(--code-token-function)"> count</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">12</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">16</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1 1 200px'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 200</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> borderRadius</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 12</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> border</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1px solid var(--line)'</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTrail</span><span style="color:var(--code-token-function)"> count</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">3</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">44</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1 1 200px'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 200</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> borderRadius</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 12</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> border</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1px solid var(--line)'</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"trail-sizes.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidTrail",table:{props:[{name:"children",type:"ReactNode",required:!1,fallback:"",text:"What it holds."},{name:"count",type:"number",required:!1,fallback:"7",text:"Beads in the trail, 2..12."},{name:"size",type:"number",required:!1,fallback:"26",text:"Width of the leading bead, CSS px."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>The trail is decoration and hidden from screen readers.</li>
<li>With reduced motion the drop jumps to the pointer with no tail.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"tails",text:"Tails"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Trail

A drop of metal that follows the pointer across its box and draws a tail of beads after it.

\`\`\`tsx
import { LiquidTrail } from 'liquid-metal-kit';

export default function Follow() {
  return (
    <LiquidTrail style={{ width: '100%', height: 260, borderRadius: 12 }}>
      <p style={{ position: 'absolute', inset: 'auto 0 14px', textAlign: 'center' }}>Move the pointer across</p>
    </LiquidTrail>
  );
}
\`\`\`

## When to use it

- A hero or an empty area that should answer the pointer.
- A playful surface people are meant to explore.

Not for:

- Over text or controls people need to use. The metal passes over what the box holds.
- Touch-only screens as the only content. It follows a finger while it drags, and rests otherwise.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidTrail } from 'liquid-metal-kit';

<LiquidTrail style={{ height: 240 }} />
\`\`\`

## Motion

The leading drop keeps up with the pointer. Each bead behind runs after the one in front of it, a little slower and a little smaller, so quick moves draw a long tail and slow ones keep it short. When the pointer leaves, the beads catch up and rest as one drop where it left.

It needs a height. A finger inside the box moves the drop and not the page. If the box fills most of a phone screen, give it \`style={{ touchAction: 'pan-y' }}\`, so that a swipe up or down still scrolls.

## Tails

\`count\` is how many beads, \`size\` the width of the first.

\`\`\`tsx
import { LiquidTrail } from 'liquid-metal-kit';

// A long fine tail, and a short heavy one.
export default function Tails() {
  return (
    <div className="row" style={{ width: '100%', gap: 16 }}>
      <LiquidTrail count={12} size={16} material="chromatic" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
      <LiquidTrail count={3} size={44} material="gold" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` | \`ReactNode\` |  | What it holds. |
| \`count\` | \`number\` | \`7\` | Beads in the trail, 2..12. |
| \`size\` | \`number\` | \`26\` | Width of the leading bead, CSS px. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidTrail\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- The trail is decoration and hidden from screen readers.
- With reduced motion the drop jumps to the pointer with no tail.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/droplets.tsx#L154"};export{o as default};
