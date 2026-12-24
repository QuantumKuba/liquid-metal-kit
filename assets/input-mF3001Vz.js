const e={slug:"input",title:"Input",description:"A text field. While it holds text, a drop pinches off its end, and pressing the drop clears it.",component:"LiquidInput",group:"Fields",also:"text field, textbox, textarea, form",blocks:[{kind:"preview",name:"input",raw:`import { useState } from 'react';
import { LiquidInput } from 'liquid-metal-kit';

export default function Username() {
  const [name, setName] = useState('quicksilver');
  return <LiquidInput label="Username" start="@" value={name} onChange={setName} style={{ width: 300 }} />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidInput } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Username</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setName</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'quicksilver'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidInput</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Username"</span><span style="color:var(--code-token-function)"> start</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"@"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setName} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 300</span><span style="color:var(--code-foreground)"> }} />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"input.tsx"},{kind:"use",yes:["Names, addresses, passwords and other short text.","Fields that can be wrong and should say why."],no:['Searching. Use <a href="/liquid-metal-kit/docs/search/">Search</a>.','Picking from known answers. Use a <a href="/liquid-metal-kit/docs/select/">Select</a>.',"Long text. The kit has no text area."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidInput } from 'liquid-metal-kit';

<LiquidInput label="Username" start="@" value={text} onChange={setText} error={text ? undefined : 'Enter a name'} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidInput } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidInput</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Username"</span><span style="color:var(--code-token-function)"> start</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"@"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{text} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setText} </span><span style="color:var(--code-token-function)">error</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{text </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-constant)"> undefined</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Enter a name'</span><span style="color:var(--code-foreground)">} /></span></span></code></pre>`,file:"input.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The rim thickens while you are in the field. The first letter makes a drop bud off the right end, and clearing the field lets the metal swallow it again.</p>
<h2 id="errors">Errors</h2><p>Set <code>error</code> and the field shakes once and shows the message under it. Set it back to <code>undefined</code> when the text changes.</p>
`},{kind:"preview",name:"input-error",raw:`import { useState } from 'react';
import { LiquidButton, LiquidInput } from 'liquid-metal-kit';

export default function Checked() {
  const [name, setName] = useState('a b');
  const [error, setError] = useState<string>();
  return (
    <form className="col" onSubmit={(e) => {
      e.preventDefault();
      setError(/^\\w{3,}$/.test(name) ? undefined : 'Use at least 3 letters or numbers.');
    }}>
      <LiquidInput label="Username" value={name} error={error} onChange={(v) => { setName(v); setError(undefined); }} style={{ width: 300 }} />
      <LiquidButton type="submit">Check</LiquidButton>
    </form>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidInput } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Checked</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setName</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'a b'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">error</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setError</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">string</span><span style="color:var(--code-foreground)">>();</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">form</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> onSubmit</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(e) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-constant)">      e</span><span style="color:var(--code-token-function)">.preventDefault</span><span style="color:var(--code-foreground)">();</span></span>
<span class="line"><span style="color:var(--code-token-function)">      setError</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">/</span><span style="color:var(--code-token-keyword)">^</span><span style="color:var(--code-token-string-expression)">\\w</span><span style="color:var(--code-token-keyword)">{3,}$</span><span style="color:var(--code-token-string-expression)">/</span><span style="color:var(--code-token-function)">.test</span><span style="color:var(--code-foreground)">(name) </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-constant)"> undefined</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Use at least 3 letters or numbers.'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-foreground)">    }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidInput</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Username"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} </span><span style="color:var(--code-token-function)">error</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{error} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(v) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-function)">setName</span><span style="color:var(--code-foreground)">(v); </span><span style="color:var(--code-token-function)">setError</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">undefined</span><span style="color:var(--code-foreground)">); }} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 300</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> type</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"submit"</span><span style="color:var(--code-foreground)">>Check&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">form</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"input-error.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidInput",table:{props:[{name:"value",type:"string",required:!0,fallback:"",text:"The current value."},{name:"onChange",type:"(value: string) => void",required:!0,fallback:"",text:"Called with the new value."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"hideLabel",type:"boolean",required:!1,fallback:"",text:"Keeps the label for screen readers only."},{name:"error",type:"string",required:!1,fallback:"",text:"Message under the field. Setting it shakes the field once."},{name:"start",type:"ReactNode",required:!1,fallback:"",text:"Inside the field, before and after the text."},{name:"end",type:"ReactNode",required:!1,fallback:"",text:"Inside the field, after the text."},{name:"clearable",type:"boolean",required:!1,fallback:"true",text:"Offers a drop that clears the field."},{name:"clearLabel",type:"string",required:!1,fallback:"'Clear'",text:"Accessible name of that drop."},{name:"size",type:"'sm' | 'md' | 'lg' | 'xl'",required:!1,fallback:"'lg'",text:"Size of the part."},{name:"radius",type:"number",required:!1,fallback:"10",text:"Corner radius, CSS px."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"input"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>The label is a real <code>label</code>. With <code>hideLabel</code> it stays there for screen readers.</li>
<li>An error marks the field as invalid, is tied to it, and is read out as soon as it appears.</li>
<li>The drop that clears is a button, and focus returns to the field after it.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"errors",text:"Errors"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Input

A text field. While it holds text, a drop pinches off its end, and pressing the drop clears it.

\`\`\`tsx
import { useState } from 'react';
import { LiquidInput } from 'liquid-metal-kit';

export default function Username() {
  const [name, setName] = useState('quicksilver');
  return <LiquidInput label="Username" start="@" value={name} onChange={setName} style={{ width: 300 }} />;
}
\`\`\`

## When to use it

- Names, addresses, passwords and other short text.
- Fields that can be wrong and should say why.

Not for:

- Searching. Use [Search](https://quantumkuba.github.io/liquid-metal-kit/docs/search.md).
- Picking from known answers. Use a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).
- Long text. The kit has no text area.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidInput } from 'liquid-metal-kit';

<LiquidInput label="Username" start="@" value={text} onChange={setText} error={text ? undefined : 'Enter a name'} />
\`\`\`

## Motion

The rim thickens while you are in the field. The first letter makes a drop bud off the right end, and clearing the field lets the metal swallow it again.

## Errors

Set \`error\` and the field shakes once and shows the message under it. Set it back to \`undefined\` when the text changes.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidInput } from 'liquid-metal-kit';

export default function Checked() {
  const [name, setName] = useState('a b');
  const [error, setError] = useState<string>();
  return (
    <form className="col" onSubmit={(e) => {
      e.preventDefault();
      setError(/^\\w{3,}$/.test(name) ? undefined : 'Use at least 3 letters or numbers.');
    }}>
      <LiquidInput label="Username" value={name} error={error} onChange={(v) => { setName(v); setError(undefined); }} style={{ width: 300 }} />
      <LiquidButton type="submit">Check</LiquidButton>
    </form>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`value\` (required) | \`string\` |  | The current value. |
| \`onChange\` (required) | \`(value: string) => void\` |  | Called with the new value. |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`hideLabel\` | \`boolean\` |  | Keeps the label for screen readers only. |
| \`error\` | \`string\` |  | Message under the field. Setting it shakes the field once. |
| \`start\` | \`ReactNode\` |  | Inside the field, before and after the text. |
| \`end\` | \`ReactNode\` |  | Inside the field, after the text. |
| \`clearable\` | \`boolean\` | \`true\` | Offers a drop that clears the field. |
| \`clearLabel\` | \`string\` | \`'Clear'\` | Accessible name of that drop. |
| \`size\` | \`'sm' \\| 'md' \\| 'lg' \\| 'xl'\` | \`'lg'\` | Size of the part. |
| \`radius\` | \`number\` | \`10\` | Corner radius, CSS px. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidInput\` also passes on every other attribute of a \`<input>\`.

## Accessibility

- The label is a real \`label\`. With \`hideLabel\` it stays there for screen readers.
- An error marks the field as invalid, is tied to it, and is read out as soon as it appears.
- The drop that clears is a button, and focus returns to the field after it.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L547"};export{e as default};
