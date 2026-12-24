const e={slug:"search",title:"Search",description:"A search field whose magnifying glass sheds a drop that becomes the caret.",component:"LiquidSearch",group:"Fields",also:"magnifier, command palette, find, autocomplete",blocks:[{kind:"preview",name:"search",raw:`import { useEffect, useState } from 'react';
import { LiquidSearch } from 'liquid-metal-kit';

const METALS = ['Mercury', 'Gallium', 'Indium', 'Silver', 'Gold', 'Tin', 'Copper', 'Titanium'];

export default function Metals() {
  const [text, setText] = useState('');
  const [found, setFound] = useState(METALS);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setBusy(true);
    const wait = setTimeout(() => {
      setFound(METALS.filter((m) => m.toLowerCase().includes(text.trim().toLowerCase())));
      setBusy(false);
    }, 900);
    return () => clearTimeout(wait);
  }, [text]);

  return (
    <div className="col" style={{ width: '100%', maxWidth: 420 }}>
      <LiquidSearch label="Search metals" placeholder="Search metals" value={text} onChange={setText} searching={busy} />
      <p aria-live="polite">{found.join(', ') || 'Nothing by that name'}</p>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidSearch } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> METALS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Mercury'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Gallium'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Indium'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Silver'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Gold'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Tin'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Copper'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Titanium'</span><span style="color:var(--code-foreground)">];</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Metals</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">text</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setText</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">''</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">found</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setFound</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">METALS</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">busy</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setBusy</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-function)">    setBusy</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> wait</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-function)">      setFound</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">METALS</span><span style="color:var(--code-token-function)">.filter</span><span style="color:var(--code-foreground)">((m) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-constant)"> m</span><span style="color:var(--code-token-function)">.toLowerCase</span><span style="color:var(--code-foreground)">()</span><span style="color:var(--code-token-function)">.includes</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">text</span><span style="color:var(--code-token-function)">.trim</span><span style="color:var(--code-foreground)">()</span><span style="color:var(--code-token-function)">.toLowerCase</span><span style="color:var(--code-foreground)">())));</span></span>
<span class="line"><span style="color:var(--code-token-function)">      setBusy</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-foreground)">    }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 900</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearTimeout</span><span style="color:var(--code-foreground)">(wait);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [text]);</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> maxWidth</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 420</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSearch</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Search metals"</span><span style="color:var(--code-token-function)"> placeholder</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Search metals"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{text} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setText} </span><span style="color:var(--code-token-function)">searching</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{busy} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-token-function)"> aria-live</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"polite"</span><span style="color:var(--code-foreground)">>{</span><span style="color:var(--code-token-constant)">found</span><span style="color:var(--code-token-function)">.join</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">', '</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">||</span><span style="color:var(--code-token-string-expression)"> 'Nothing by that name'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"search.tsx"},{kind:"use",yes:["Searching a list, a page or a whole app.","Results that take a moment, with <code>searching</code>."],no:['Filtering the options of one field. <a href="/liquid-metal-kit/docs/select/">Select</a> has a filter of its own.','Any other text. Use an <a href="/liquid-metal-kit/docs/input/">Input</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidSearch } from 'liquid-metal-kit';

<LiquidSearch label="Search" placeholder="Search notes" value={text} onChange={setText}
  onSearch={(query) => find(query)} searching={busy} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidSearch } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidSearch</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Search"</span><span style="color:var(--code-token-function)"> placeholder</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Search notes"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{text} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setText}</span></span>
<span class="line"><span style="color:var(--code-token-function)">  onSearch</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(query) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> find</span><span style="color:var(--code-foreground)">(query)} </span><span style="color:var(--code-token-function)">searching</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{busy} /></span></span></code></pre>`,file:"search.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>When you step in, the glass lets go of a drop that lands in the text and stands up as the caret. Each letter makes the rim gather towards it. While <code>searching</code>, the handle curls in and orbits the lens, and when the results are in, a small wave runs along the frame.</p>
<p>Text written from right to left keeps the caret of the browser.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidSearch",table:{props:[{name:"value",type:"string",required:!0,fallback:"",text:"The current value."},{name:"onChange",type:"(value: string) => void",required:!0,fallback:"",text:"Called with the new value."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"onSearch",type:"(value: string) => void",required:!1,fallback:"",text:"Called on Enter."},{name:"searching",type:"boolean",required:!1,fallback:"false",text:"Turns the magnifying glass into a spinner until results are in."},{name:"placeholder",type:"string",required:!1,fallback:"",text:"Shown while it is empty."},{name:"height",type:"number",required:!1,fallback:"52",text:"Height, CSS px."},{name:"radius",type:"number",required:!1,fallback:"12",text:"Corner radius, CSS px."},{name:"hint",type:"ReactNode",required:!1,fallback:"",text:"Shown at the right while the field is empty, such as a shortcut hint."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"form"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>search</code> landmark with a search box inside, both named by <code>label</code>.</li>
<li>Enter runs <code>onSearch</code>, and Escape clears the field.</li>
<li>It is marked busy while it searches. Announce the results yourself, for example with <code>aria-live</code>.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Search

A search field whose magnifying glass sheds a drop that becomes the caret.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidSearch } from 'liquid-metal-kit';

const METALS = ['Mercury', 'Gallium', 'Indium', 'Silver', 'Gold', 'Tin', 'Copper', 'Titanium'];

export default function Metals() {
  const [text, setText] = useState('');
  const [found, setFound] = useState(METALS);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setBusy(true);
    const wait = setTimeout(() => {
      setFound(METALS.filter((m) => m.toLowerCase().includes(text.trim().toLowerCase())));
      setBusy(false);
    }, 900);
    return () => clearTimeout(wait);
  }, [text]);

  return (
    <div className="col" style={{ width: '100%', maxWidth: 420 }}>
      <LiquidSearch label="Search metals" placeholder="Search metals" value={text} onChange={setText} searching={busy} />
      <p aria-live="polite">{found.join(', ') || 'Nothing by that name'}</p>
    </div>
  );
}
\`\`\`

## When to use it

- Searching a list, a page or a whole app.
- Results that take a moment, with \`searching\`.

Not for:

- Filtering the options of one field. [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md) has a filter of its own.
- Any other text. Use an [Input](https://quantumkuba.github.io/liquid-metal-kit/docs/input.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidSearch } from 'liquid-metal-kit';

<LiquidSearch label="Search" placeholder="Search notes" value={text} onChange={setText}
  onSearch={(query) => find(query)} searching={busy} />
\`\`\`

## Motion

When you step in, the glass lets go of a drop that lands in the text and stands up as the caret. Each letter makes the rim gather towards it. While \`searching\`, the handle curls in and orbits the lens, and when the results are in, a small wave runs along the frame.

Text written from right to left keeps the caret of the browser.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`value\` (required) | \`string\` |  | The current value. |
| \`onChange\` (required) | \`(value: string) => void\` |  | Called with the new value. |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`onSearch\` | \`(value: string) => void\` |  | Called on Enter. |
| \`searching\` | \`boolean\` | \`false\` | Turns the magnifying glass into a spinner until results are in. |
| \`placeholder\` | \`string\` |  | Shown while it is empty. |
| \`height\` | \`number\` | \`52\` | Height, CSS px. |
| \`radius\` | \`number\` | \`12\` | Corner radius, CSS px. |
| \`hint\` | \`ReactNode\` |  | Shown at the right while the field is empty, such as a shortcut hint. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidSearch\` also passes on every other attribute of a \`<form>\`.

## Accessibility

- It is a \`search\` landmark with a search box inside, both named by \`label\`.
- Enter runs \`onSearch\`, and Escape clears the field.
- It is marked busy while it searches. Announce the results yourself, for example with \`aria-live\`.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/LiquidSearch.tsx#L34"};export{e as default};
