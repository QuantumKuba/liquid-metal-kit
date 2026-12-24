const o={slug:"menu",title:"Menu",description:"Actions, checks, choices and submenus that well out of one button.",component:"LiquidMenu",group:"Actions",also:"dropdown, dropdown menu, context menu, actions",blocks:[{kind:"preview",name:"menu",raw:`import { useState } from 'react';
import { LiquidMenu } from 'liquid-metal-kit';

export default function Options() {
  const [autosave, setAutosave] = useState(true);
  const [sort, setSort] = useState('newest');
  return (
    <LiquidMenu trigger="Options" label="Options" items={[
      { label: 'Copy link', hint: '⌘C' },
      { label: 'Share', items: [{ label: 'As a page' }, { label: 'As a file' }] },
      'separator',
      { label: 'Autosave', checked: autosave, onSelect: () => setAutosave(!autosave) },
      { heading: 'Sort by' },
      { label: 'Newest', radio: true, checked: sort === 'newest', onSelect: () => setSort('newest') },
      { label: 'Name', radio: true, checked: sort === 'name', onSelect: () => setSort('name') },
      'separator',
      { label: 'Delete', danger: true },
    ]} />
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidMenu } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Options</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">autosave</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setAutosave</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">sort</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setSort</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'newest'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidMenu</span><span style="color:var(--code-token-function)"> trigger</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Options"</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Options"</span><span style="color:var(--code-token-function)"> items</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Copy link'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> hint</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '⌘C'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Share'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> items</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> [{ label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'As a page'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'As a file'</span><span style="color:var(--code-foreground)"> }] }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-token-string-expression)">      'separator'</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Autosave'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> checked</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> autosave</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> onSelect</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setAutosave</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">autosave) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { heading</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Sort by'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Newest'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> radio</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> true</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> checked</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> sort </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-token-string-expression)"> 'newest'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> onSelect</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setSort</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'newest'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Name'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> radio</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> true</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> checked</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> sort </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-token-string-expression)"> 'name'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> onSelect</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setSort</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'name'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-token-string-expression)">      'separator'</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Delete'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> danger</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> true</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">    ]} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"menu.tsx"},{kind:"use",yes:["Actions that do not all fit on the page.","Settings you turn on and off in passing.","Choosing a sort order, with <code>radio</code> items."],no:['Choosing a value in a form. Use a <a href="/liquid-metal-kit/docs/select/">Select</a>.','Text, fields or anything that is not a list. Use a <a href="/liquid-metal-kit/docs/popover/">Popover</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidMenu } from 'liquid-metal-kit';

<LiquidMenu trigger="Options" label="Options" items={[
  { label: 'Copy link', hint: '⌘C', onSelect: copy },
  { label: 'Share', items: [{ label: 'As a page' }, { label: 'As a file' }] },
  'separator',
  { label: 'Autosave', checked: on, onSelect: () => setOn(!on) },
  { heading: 'Sort by' },
  { label: 'Newest', radio: true, checked: true },
  'separator',
  { label: 'Delete', danger: true, onSelect: remove },
]} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidMenu } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidMenu</span><span style="color:var(--code-token-function)"> trigger</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Options"</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Options"</span><span style="color:var(--code-token-function)"> items</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Copy link'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> hint</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '⌘C'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> onSelect</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> copy }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Share'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> items</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> [{ label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'As a page'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'As a file'</span><span style="color:var(--code-foreground)"> }] }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-token-string-expression)">  'separator'</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Autosave'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> checked</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> on</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> onSelect</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOn</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">on) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { heading</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Sort by'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Newest'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> radio</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> true</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> checked</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> true</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-token-string-expression)">  'separator'</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Delete'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> danger</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> true</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> onSelect</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> remove }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">]} /></span></span></code></pre>`,file:"menu.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>A drop leaves the button, swells into the panel, and the neck between them snaps. Inside, a piece of metal follows the highlighted row and stretches as it goes from one to the next.</p>
<h2 id="items">Items</h2><p>An item is an object with a <code>label</code>, or <code>&#39;separator&#39;</code>, or a <code>heading</code>.</p>
<div class="table"><table><thead><tr><th>Field</th><th>What it does</th></tr></thead><tbody><tr><td><code>onSelect</code></td><td>Runs when it is chosen.</td></tr><tr><td><code>icon</code>, <code>hint</code></td><td>An icon before the label, and a shortcut after it.</td></tr><tr><td><code>checked</code></td><td>Makes it a check. Choosing it leaves the menu open.</td></tr><tr><td><code>radio</code></td><td>With <code>checked</code>, one of a group. Choosing it closes the menu.</td></tr><tr><td><code>items</code></td><td>Opens a submenu.</td></tr><tr><td><code>danger</code>, <code>disabled</code></td><td>Marks it as dangerous, or turns it off.</td></tr></tbody></table></div>`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidMenu",table:{props:[{name:"items",type:"LiquidMenuEntry[]",required:!0,fallback:"",text:"The entries."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name of the menu."},{name:"trigger",type:"ReactNode",required:!1,fallback:"",text:"Label of the button that opens it."},{name:"side",type:"'bottom' | 'top'",required:!1,fallback:"'bottom'",text:"Which side it opens on, or comes from."},{name:"align",type:"'start' | 'center' | 'end'",required:!1,fallback:"'start'",text:"How it lines up with that side."},{name:"button",type:"Omit<LiquidButtonProps, 'children' | 'onClick'>",required:!1,fallback:"",text:"Props for the button that opens it."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:null}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>Arrow keys, Home and End move through it. Typing jumps to a row by its first letters.</li>
<li>The right arrow opens a submenu and the left arrow closes it.</li>
<li>Escape closes it and puts focus back on the button.</li>
<li>It flips to the other side when there is no room below.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"items",text:"Items"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Menu

Actions, checks, choices and submenus that well out of one button.

\`\`\`tsx
import { useState } from 'react';
import { LiquidMenu } from 'liquid-metal-kit';

export default function Options() {
  const [autosave, setAutosave] = useState(true);
  const [sort, setSort] = useState('newest');
  return (
    <LiquidMenu trigger="Options" label="Options" items={[
      { label: 'Copy link', hint: '⌘C' },
      { label: 'Share', items: [{ label: 'As a page' }, { label: 'As a file' }] },
      'separator',
      { label: 'Autosave', checked: autosave, onSelect: () => setAutosave(!autosave) },
      { heading: 'Sort by' },
      { label: 'Newest', radio: true, checked: sort === 'newest', onSelect: () => setSort('newest') },
      { label: 'Name', radio: true, checked: sort === 'name', onSelect: () => setSort('name') },
      'separator',
      { label: 'Delete', danger: true },
    ]} />
  );
}
\`\`\`

## When to use it

- Actions that do not all fit on the page.
- Settings you turn on and off in passing.
- Choosing a sort order, with \`radio\` items.

Not for:

- Choosing a value in a form. Use a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).
- Text, fields or anything that is not a list. Use a [Popover](https://quantumkuba.github.io/liquid-metal-kit/docs/popover.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidMenu } from 'liquid-metal-kit';

<LiquidMenu trigger="Options" label="Options" items={[
  { label: 'Copy link', hint: '⌘C', onSelect: copy },
  { label: 'Share', items: [{ label: 'As a page' }, { label: 'As a file' }] },
  'separator',
  { label: 'Autosave', checked: on, onSelect: () => setOn(!on) },
  { heading: 'Sort by' },
  { label: 'Newest', radio: true, checked: true },
  'separator',
  { label: 'Delete', danger: true, onSelect: remove },
]} />
\`\`\`

## Motion

A drop leaves the button, swells into the panel, and the neck between them snaps. Inside, a piece of metal follows the highlighted row and stretches as it goes from one to the next.

## Items

An item is an object with a \`label\`, or \`'separator'\`, or a \`heading\`.

| Field | What it does |
| --- | --- |
| \`onSelect\` | Runs when it is chosen. |
| \`icon\`, \`hint\` | An icon before the label, and a shortcut after it. |
| \`checked\` | Makes it a check. Choosing it leaves the menu open. |
| \`radio\` | With \`checked\`, one of a group. Choosing it closes the menu. |
| \`items\` | Opens a submenu. |
| \`danger\`, \`disabled\` | Marks it as dangerous, or turns it off. |

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`items\` (required) | \`LiquidMenuEntry[]\` |  | The entries. |
| \`label\` (required) | \`string\` |  | Accessible name of the menu. |
| \`trigger\` | \`ReactNode\` |  | Label of the button that opens it. |
| \`side\` | \`'bottom' \\| 'top'\` | \`'bottom'\` | Which side it opens on, or comes from. |
| \`align\` | \`'start' \\| 'center' \\| 'end'\` | \`'start'\` | How it lines up with that side. |
| \`button\` | \`Omit<LiquidButtonProps, 'children' \\| 'onClick'>\` |  | Props for the button that opens it. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

## Accessibility

- Arrow keys, Home and End move through it. Typing jumps to a row by its first letters.
- The right arrow opens a submenu and the left arrow closes it.
- Escape closes it and puts focus back on the button.
- It flips to the other side when there is no room below.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/overlays.tsx#L218"};export{o as default};
