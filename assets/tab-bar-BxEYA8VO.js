const o={slug:"tab-bar",title:"Tab bar",description:"The main sections of an app in a floating bar, with a slug of metal under the current one.",component:"LiquidTabBar",group:"Moving around",also:"bottom navigation, navigation, dock, mobile",blocks:[{kind:"preview",name:"tab-bar",raw:`import { useState } from 'react';
import { LiquidTabBar } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d={d} /></svg>;
const SECTIONS = [
  { value: 'home', label: 'Home', icon: icon('M3 8l6-5 6 5v7H3z') },
  { value: 'library', label: 'Library', icon: icon('M3 3h4v12H3zM11 3h4v12h-4z') },
  { value: 'alerts', label: 'Alerts', icon: icon('M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3') },
  { value: 'you', label: 'You', icon: icon('M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z') },
];

export default function Sections() {
  const [section, setSection] = useState('home');
  return <LiquidTabBar label="Main" items={SECTIONS} value={section} onChange={setSection} style={{ width: 'min(340px, 100%)' }} />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabBar } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> (d</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> string</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-token-function)"> aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-token-function)"> width</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"18"</span><span style="color:var(--code-token-function)"> height</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"18"</span><span style="color:var(--code-token-function)"> viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"0 0 18 18"</span><span style="color:var(--code-token-function)"> fill</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"none"</span><span style="color:var(--code-token-function)"> stroke</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"currentColor"</span><span style="color:var(--code-token-function)"> strokeWidth</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"1.6"</span><span style="color:var(--code-token-function)"> strokeLinejoin</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"round"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">path</span><span style="color:var(--code-token-function)"> d</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{d} />&#x3C;/</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-foreground)">>;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> SECTIONS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'home'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Home'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'M3 8l6-5 6 5v7H3z'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'library'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Library'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'M3 3h4v12H3zM11 3h4v12h-4z'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'alerts'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Alerts'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'you'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'You'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">];</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Sections</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">section</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setSection</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'home'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabBar</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Main"</span><span style="color:var(--code-token-function)"> items</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">SECTIONS</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{section} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setSection} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(340px, 100%)'</span><span style="color:var(--code-foreground)"> }} />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"tab-bar.tsx"},{kind:"use",yes:["Three to five main sections, above all on a phone."],no:['Views within one page. Use <a href="/liquid-metal-kit/docs/tabs/">Tabs</a>.','Actions. Use a <a href="/liquid-metal-kit/docs/button-group/">Button group</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidTabBar } from 'liquid-metal-kit';

<LiquidTabBar label="Main" value={view} onChange={setView}
  items={[{ value: 'all', label: 'Home', icon: <HomeIcon /> }, { value: 'mine', label: 'Library' }]} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabBar } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabBar</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Main"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{view} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setView}</span></span>
<span class="line"><span style="color:var(--code-token-function)">  items</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'all'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Home'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">HomeIcon</span><span style="color:var(--code-foreground)"> /> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'mine'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Library'</span><span style="color:var(--code-foreground)"> }]} /></span></span></code></pre>`,file:"tab-bar.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The slug pulls itself across to the new section, thinning to a neck in the middle on the way.</p>
<p>Press the slug and hold: it lifts. Drag it along the bar and let go, and it settles on the nearest section. Holding another section for a moment brings the slug over to it first. A quick click still works as ever.</p>
<h2 id="with-a-router">With a router</h2><p>Give the items an <code>href</code> and they become links. Keep <code>value</code> in step with the current address.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidTabBar",table:{props:[{name:"items",type:"ReadonlyArray<{ value: T; label: string; icon?: ReactNode; href?: string }>",required:!0,fallback:"",text:"The entries."},{name:"value",type:"T",required:!0,fallback:"",text:"The current value."},{name:"onChange",type:"(value: T) => void",required:!0,fallback:"",text:"Called with the new value."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"element"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>nav</code> named by <code>label</code>, and the current item is marked as the current page.</li>
<li>Each item is an ordinary button, or a link when it has an <code>href</code>.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"with-a-router",text:"With a router"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Tab bar

The main sections of an app in a floating bar, with a slug of metal under the current one.

\`\`\`tsx
import { useState } from 'react';
import { LiquidTabBar } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d={d} /></svg>;
const SECTIONS = [
  { value: 'home', label: 'Home', icon: icon('M3 8l6-5 6 5v7H3z') },
  { value: 'library', label: 'Library', icon: icon('M3 3h4v12H3zM11 3h4v12h-4z') },
  { value: 'alerts', label: 'Alerts', icon: icon('M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3') },
  { value: 'you', label: 'You', icon: icon('M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z') },
];

export default function Sections() {
  const [section, setSection] = useState('home');
  return <LiquidTabBar label="Main" items={SECTIONS} value={section} onChange={setSection} style={{ width: 'min(340px, 100%)' }} />;
}
\`\`\`

## When to use it

- Three to five main sections, above all on a phone.

Not for:

- Views within one page. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).
- Actions. Use a [Button group](https://quantumkuba.github.io/liquid-metal-kit/docs/button-group.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidTabBar } from 'liquid-metal-kit';

<LiquidTabBar label="Main" value={view} onChange={setView}
  items={[{ value: 'all', label: 'Home', icon: <HomeIcon /> }, { value: 'mine', label: 'Library' }]} />
\`\`\`

## Motion

The slug pulls itself across to the new section, thinning to a neck in the middle on the way.

Press the slug and hold: it lifts. Drag it along the bar and let go, and it settles on the nearest section. Holding another section for a moment brings the slug over to it first. A quick click still works as ever.

## With a router

Give the items an \`href\` and they become links. Keep \`value\` in step with the current address.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`items\` (required) | \`ReadonlyArray<{ value: T; label: string; icon?: ReactNode; href?: string }>\` |  | The entries. |
| \`value\` (required) | \`T\` |  | The current value. |
| \`onChange\` (required) | \`(value: T) => void\` |  | Called with the new value. |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidTabBar\` also passes on every other attribute of its element.

## Accessibility

- It is a \`nav\` named by \`label\`, and the current item is marked as the current page.
- Each item is an ordinary button, or a link when it has an \`href\`.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L656"};export{o as default};
