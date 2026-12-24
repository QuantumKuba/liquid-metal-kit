const e={slug:"tabs",title:"Tabs",description:"Pick one of a few. The metal frame stretches, necks and pulls itself across.",component:"LiquidTabs",group:"Moving around",also:"segmented control, toggle group, radio, pills",blocks:[{kind:"preview",name:"tabs",raw:`import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const VIEWS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const;

export default function Calendar() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  return <LiquidTabs label="Calendar view" options={VIEWS} value={view} onChange={setView} />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> VIEWS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'day'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Day'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'week'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Week'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'month'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Month'</span><span style="color:var(--code-foreground)"> }] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Calendar</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">view</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setView</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-string-expression)">'day'</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-string-expression)"> 'week'</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-string-expression)"> 'month'</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'week'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Calendar view"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">VIEWS</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{view} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setView} />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"tabs.tsx"},{kind:"use",yes:["Two to five choices that should all be in view.","Switching how the same thing is shown, such as day, week and month."],no:['The main sections of an app. Use a <a href="/liquid-metal-kit/docs/tab-bar/">Tab bar</a>.','More than five, or long names. Use a <a href="/liquid-metal-kit/docs/select/">Select</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidTabs } from 'liquid-metal-kit';

<LiquidTabs label="View" value={view} onChange={setView}
  options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"View"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{view} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setView}</span></span>
<span class="line"><span style="color:var(--code-token-function)">  options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'all'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'All'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'mine'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Mine'</span><span style="color:var(--code-foreground)"> }]} /></span></span></code></pre>`,file:"tabs.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidTabs",table:{props:[{name:"options",type:"ReadonlyArray<{ value: T; label: ReactNode }>",required:!0,fallback:"",text:"The choices."},{name:"value",type:"T",required:!0,fallback:"",text:"The current value."},{name:"onChange",type:"(value: T) => void",required:!0,fallback:"",text:"Called with the new value."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"thickness",type:"number",required:!1,fallback:"1.5",text:"Thickness of the metal, CSS px."},{name:"radius",type:"number",required:!1,fallback:"6",text:"Corner radius, CSS px."},{name:"fill",type:"readonly [number, number, number, number]",required:!1,fallback:"[1, 1, 1, 0.07]",text:"Fill behind the selected label, RGBA 0..1."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>radiogroup</code>: one stop for Tab, and the arrow keys change the choice.</li>
<li>It chooses a value and does not show or hide anything. Render the matching content yourself.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Tabs

Pick one of a few. The metal frame stretches, necks and pulls itself across.

\`\`\`tsx
import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const VIEWS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const;

export default function Calendar() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  return <LiquidTabs label="Calendar view" options={VIEWS} value={view} onChange={setView} />;
}
\`\`\`

## When to use it

- Two to five choices that should all be in view.
- Switching how the same thing is shown, such as day, week and month.

Not for:

- The main sections of an app. Use a [Tab bar](https://quantumkuba.github.io/liquid-metal-kit/docs/tab-bar.md).
- More than five, or long names. Use a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidTabs } from 'liquid-metal-kit';

<LiquidTabs label="View" value={view} onChange={setView}
  options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} />
\`\`\`

## Motion

The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`options\` (required) | \`ReadonlyArray<{ value: T; label: ReactNode }>\` |  | The choices. |
| \`value\` (required) | \`T\` |  | The current value. |
| \`onChange\` (required) | \`(value: T) => void\` |  | Called with the new value. |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`thickness\` | \`number\` | \`1.5\` | Thickness of the metal, CSS px. |
| \`radius\` | \`number\` | \`6\` | Corner radius, CSS px. |
| \`fill\` | \`readonly [number, number, number, number]\` | \`[1, 1, 1, 0.07]\` | Fill behind the selected label, RGBA 0..1. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidTabs\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- It is a \`radiogroup\`: one stop for Tab, and the arrow keys change the choice.
- It chooses a value and does not show or hide anything. Render the matching content yourself.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/components.tsx#L214"};export{e as default};
