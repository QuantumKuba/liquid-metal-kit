const e={slug:"checkbox",title:"Checkbox",description:"A drop of metal wells up and fills the box, and the mark is cut into it.",component:"LiquidCheckbox",group:"Fields",also:"tick, check, tri-state, indeterminate",blocks:[{kind:"preview",name:"checkbox",raw:`import { useState } from 'react';
import { LiquidCheckbox } from 'liquid-metal-kit';

export default function Updates() {
  const [mail, setMail] = useState(true);
  const [phone, setPhone] = useState(false);
  const all = mail && phone;
  return (
    <div className="col">
      <LiquidCheckbox checked={all} indeterminate={!all && (mail || phone)} onChange={(on) => { setMail(on); setPhone(on); }}>All updates</LiquidCheckbox>
      <LiquidCheckbox checked={mail} onChange={setMail} style={{ marginLeft: 34 }}>By email</LiquidCheckbox>
      <LiquidCheckbox checked={phone} onChange={setPhone} style={{ marginLeft: 34 }}>By phone</LiquidCheckbox>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCheckbox } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Updates</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">mail</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setMail</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">phone</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setPhone</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-token-constant)"> all</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> mail </span><span style="color:var(--code-token-keyword)">&#x26;&#x26;</span><span style="color:var(--code-foreground)"> phone;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{all} </span><span style="color:var(--code-token-function)">indeterminate</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">all </span><span style="color:var(--code-token-keyword)">&#x26;&#x26;</span><span style="color:var(--code-foreground)"> (mail </span><span style="color:var(--code-token-keyword)">||</span><span style="color:var(--code-foreground)"> phone)} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(on) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-function)">setMail</span><span style="color:var(--code-foreground)">(on); </span><span style="color:var(--code-token-function)">setPhone</span><span style="color:var(--code-foreground)">(on); }}>All updates&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{mail} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setMail} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ marginLeft</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 34</span><span style="color:var(--code-foreground)"> }}>By email&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{phone} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setPhone} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ marginLeft</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 34</span><span style="color:var(--code-foreground)"> }}>By phone&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"checkbox.tsx"},{kind:"use",yes:["Choosing any number from a list.","Agreeing to something in a form that is sent later."],no:['A setting that takes effect at once. Use a <a href="/liquid-metal-kit/docs/switch/">Switch</a>.','Choosing exactly one. Use <a href="/liquid-metal-kit/docs/tabs/">Tabs</a> or a <a href="/liquid-metal-kit/docs/select/">Select</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidCheckbox } from 'liquid-metal-kit';

<LiquidCheckbox checked={on} onChange={setOn}>Email me updates</LiquidCheckbox>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCheckbox } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{on} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setOn}>Email me updates&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"checkbox.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The metal rises from the middle of the box as a drop, sticks to the frame, and settles into its corners. Clearing the box drains it.</p>
<h2 id="partly-on">Partly on</h2><p><code>indeterminate</code> shows a dash, for a box that stands for a group in which only some are on. Set it together with <code>checked={false}</code>.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidCheckbox",table:{props:[{name:"checked",type:"boolean",required:!0,fallback:"",text:"Whether it is on."},{name:"onChange",type:"(checked: boolean) => void",required:!0,fallback:"",text:"Called with the new value."},{name:"indeterminate",type:"boolean",required:!1,fallback:"false",text:"Shows a dash, for a group that is partly on."},{name:"children",type:"ReactNode",required:!1,fallback:"",text:"Visible label. Without it, give an `aria-label`."},{name:"size",type:"number",required:!1,fallback:"22",text:"Size of the part."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"input"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>A real checkbox lies under the metal, so forms, Space and screen readers treat it as one.</li>
<li>The text beside it is part of its label and can be pressed too. Without text, give it an <code>aria-label</code>.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"partly-on",text:"Partly on"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Checkbox

A drop of metal wells up and fills the box, and the mark is cut into it.

\`\`\`tsx
import { useState } from 'react';
import { LiquidCheckbox } from 'liquid-metal-kit';

export default function Updates() {
  const [mail, setMail] = useState(true);
  const [phone, setPhone] = useState(false);
  const all = mail && phone;
  return (
    <div className="col">
      <LiquidCheckbox checked={all} indeterminate={!all && (mail || phone)} onChange={(on) => { setMail(on); setPhone(on); }}>All updates</LiquidCheckbox>
      <LiquidCheckbox checked={mail} onChange={setMail} style={{ marginLeft: 34 }}>By email</LiquidCheckbox>
      <LiquidCheckbox checked={phone} onChange={setPhone} style={{ marginLeft: 34 }}>By phone</LiquidCheckbox>
    </div>
  );
}
\`\`\`

## When to use it

- Choosing any number from a list.
- Agreeing to something in a form that is sent later.

Not for:

- A setting that takes effect at once. Use a [Switch](https://quantumkuba.github.io/liquid-metal-kit/docs/switch.md).
- Choosing exactly one. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md) or a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidCheckbox } from 'liquid-metal-kit';

<LiquidCheckbox checked={on} onChange={setOn}>Email me updates</LiquidCheckbox>
\`\`\`

## Motion

The metal rises from the middle of the box as a drop, sticks to the frame, and settles into its corners. Clearing the box drains it.

## Partly on

\`indeterminate\` shows a dash, for a box that stands for a group in which only some are on. Set it together with \`checked={false}\`.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`checked\` (required) | \`boolean\` |  | Whether it is on. |
| \`onChange\` (required) | \`(checked: boolean) => void\` |  | Called with the new value. |
| \`indeterminate\` | \`boolean\` | \`false\` | Shows a dash, for a group that is partly on. |
| \`children\` | \`ReactNode\` |  | Visible label. Without it, give an \`aria-label\`. |
| \`size\` | \`number\` | \`22\` | Size of the part. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidCheckbox\` also passes on every other attribute of a \`<input>\`.

## Accessibility

- A real checkbox lies under the metal, so forms, Space and screen readers treat it as one.
- The text beside it is part of its label and can be pressed too. Without text, give it an \`aria-label\`.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L342"};export{e as default};
