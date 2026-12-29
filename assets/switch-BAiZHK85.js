const e={slug:"switch",title:"Switch",description:"On or off, at once. The knob is a drop that stretches as it crosses.",component:"LiquidSwitch",group:"Fields",also:"toggle, on off",blocks:[{kind:"preview",name:"switch",raw:`import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Autosave() {
  const [on, setOn] = useState(true);
  return (
    <div className="row">
      <span aria-hidden="true">Autosave</span>
      <LiquidSwitch label="Autosave" checked={on} onChange={setOn} size={36} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidSwitch } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Autosave</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">on</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setOn</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-foreground)">>Autosave&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSwitch</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Autosave"</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{on} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setOn} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">36</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"switch.tsx"},{kind:"use",yes:["Settings that take effect the moment you change them."],no:['Answers in a form that is sent later. Use a <a href="/liquid-metal-kit/docs/checkbox/">Checkbox</a>.','A choice between two named things. Use <a href="/liquid-metal-kit/docs/tabs/">Tabs</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidSwitch } from 'liquid-metal-kit';

<LiquidSwitch label="Autosave" checked={on} onChange={setOn} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidSwitch } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidSwitch</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Autosave"</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{on} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setOn} /></span></span></code></pre>`,file:"switch.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The front of the drop reaches the other side first and pulls the rest after it. When it is on, the metal flows. When it is off, it rests.</p>
<h2 id="a-loose-bead">A loose bead</h2><p>With <code>variant=&quot;bead&quot;</code> the knob is loose metal in a metal rim. Its front runs ahead and the rest pours after it through a neck. A last bead is left behind and catches up. The metal splashes against the far end and wobbles until it rests, and the rim swells where it passes.</p>
`},{kind:"preview",name:"switch-bead",raw:`import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Loose() {
  const [wifi, setWifi] = useState(true), [quiet, setQuiet] = useState(false);
  return (
    <div className="row" style={{ gap: 36 }}>
      <LiquidSwitch variant="bead" label="Wi-Fi" checked={wifi} onChange={setWifi} size={48} />
      <LiquidSwitch variant="bead" label="Do not disturb" checked={quiet} onChange={setQuiet} size={36} material="gold" />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidSwitch } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Loose</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">wifi</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setWifi</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">quiet</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setQuiet</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 36</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSwitch</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"bead"</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Wi-Fi"</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{wifi} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setWifi} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">48</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSwitch</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"bead"</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Do not disturb"</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{quiet} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setQuiet} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">36</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"switch-bead.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidSwitch",table:{props:[{name:"checked",type:"boolean",required:!0,fallback:"",text:"Whether it is on."},{name:"onChange",type:"(checked: boolean) => void",required:!0,fallback:"",text:"Called with the new value."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"variant",type:"'drop' | 'bead'",required:!1,fallback:"'drop'",text:"`drop` is a knob that stretches as it crosses. `bead` is loose metal in a metal rim: it pours across, splashes against the far end and wobbles to rest."},{name:"size",type:"number",required:!1,fallback:"26",text:"Height in CSS px; width follows."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"button"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a button with the role <code>switch</code>, and says whether it is on.</li>
<li><code>label</code> is its name but is not shown, so put visible text beside it.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"a-loose-bead",text:"A loose bead"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Switch

On or off, at once. The knob is a drop that stretches as it crosses.

\`\`\`tsx
import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Autosave() {
  const [on, setOn] = useState(true);
  return (
    <div className="row">
      <span aria-hidden="true">Autosave</span>
      <LiquidSwitch label="Autosave" checked={on} onChange={setOn} size={36} />
    </div>
  );
}
\`\`\`

## When to use it

- Settings that take effect the moment you change them.

Not for:

- Answers in a form that is sent later. Use a [Checkbox](https://quantumkuba.github.io/liquid-metal-kit/docs/checkbox.md).
- A choice between two named things. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidSwitch } from 'liquid-metal-kit';

<LiquidSwitch label="Autosave" checked={on} onChange={setOn} />
\`\`\`

## Motion

The front of the drop reaches the other side first and pulls the rest after it. When it is on, the metal flows. When it is off, it rests.

## A loose bead

With \`variant="bead"\` the knob is loose metal in a metal rim. Its front runs ahead and the rest pours after it through a neck. A last bead is left behind and catches up. The metal splashes against the far end and wobbles until it rests, and the rim swells where it passes.

\`\`\`tsx
import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Loose() {
  const [wifi, setWifi] = useState(true), [quiet, setQuiet] = useState(false);
  return (
    <div className="row" style={{ gap: 36 }}>
      <LiquidSwitch variant="bead" label="Wi-Fi" checked={wifi} onChange={setWifi} size={48} />
      <LiquidSwitch variant="bead" label="Do not disturb" checked={quiet} onChange={setQuiet} size={36} material="gold" />
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`checked\` (required) | \`boolean\` |  | Whether it is on. |
| \`onChange\` (required) | \`(checked: boolean) => void\` |  | Called with the new value. |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`variant\` | \`'drop' \\| 'bead'\` | \`'drop'\` | \`drop\` is a knob that stretches as it crosses. \`bead\` is loose metal in a metal rim: it pours across, splashes against the far end and wobbles to rest. |
| \`size\` | \`number\` | \`26\` | Height in CSS px; width follows. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidSwitch\` also passes on every other attribute of a \`<button>\`.

## Accessibility

- It is a button with the role \`switch\`, and says whether it is on.
- \`label\` is its name but is not shown, so put visible text beside it.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/components.tsx#L239"};export{e as default};
