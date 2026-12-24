const n={slug:"button",title:"Button",description:"A button with weight. It sinks under a press, stretches when you drag it, and shows by itself that it is busy.",component:"LiquidButton",group:"Actions",also:"CTA, click, press",blocks:[{kind:"preview",name:"button",raw:`import { LiquidButton } from 'liquid-metal-kit';

export default function Buttons() {
  return (
    <div className="row">
      <LiquidButton size="lg">Save changes</LiquidButton>
      <LiquidButton size="lg" variant="outline">Cancel</LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Buttons</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-foreground)">>Save changes&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-foreground)">>Cancel&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"button.tsx"},{kind:"use",yes:["The main action of a view, as solid metal.","Everything beside it, as an outline.","Links that should look like buttons, with <code>href</code>."],no:['One important action with its own stages. Use an <a href="/liquid-metal-kit/docs/action-button/">Action button</a>.','Several small actions side by side. Use a <a href="/liquid-metal-kit/docs/button-group/">Button group</a>.','Switching between views. Use <a href="/liquid-metal-kit/docs/tabs/">Tabs</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidButton } from 'liquid-metal-kit';

<LiquidButton size="lg" onClick={() => save()}>Save</LiquidButton>
<LiquidButton variant="outline" href="/docs">Read the docs</LiquidButton>
<LiquidButton variant="outline" aria-label="Share" icon={<ShareIcon />} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> save</span><span style="color:var(--code-foreground)">()}>Save&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> href</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"/docs"</span><span style="color:var(--code-foreground)">>Read the docs&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> aria-label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Share"</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{&#x3C;</span><span style="color:var(--code-token-constant)">ShareIcon</span><span style="color:var(--code-foreground)"> />} /></span></span></code></pre>`,file:"button.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>Press it and the metal sinks about 3 px. Hold and drag, and it stretches after the pointer, then swings back when you let go. Set <code>pull={false}</code> to keep it still under a drag. Each movement is a spring, so a second press picks up where the first one was.</p>
<h2 id="waiting">Waiting</h2><p>Return a promise from <code>onClick</code>. A bead of metal runs round the button and further presses are ignored until the promise settles.</p>
`},{kind:"preview",name:"button-busy",raw:`import { LiquidButton } from 'liquid-metal-kit';

const save = () => new Promise((done) => setTimeout(done, 2400));

export default function Busy() {
  return <LiquidButton size="lg" onClick={save}>Save changes</LiquidButton>;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-function)"> save</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-keyword)"> new</span><span style="color:var(--code-token-constant)"> Promise</span><span style="color:var(--code-foreground)">((done) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 2400</span><span style="color:var(--code-foreground)">));</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Busy</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{save}>Save changes&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"button-busy.tsx"},{kind:"html",html:`<h2 id="sizes-and-icons">Sizes and icons</h2><p><code>sm</code> is 32 px high, <code>md</code> 40, <code>lg</code> 48 and <code>xl</code> 64. Leave out the text and the button becomes a square for its icon.</p>
`},{kind:"preview",name:"button-sizes",raw:`import { LiquidButton } from 'liquid-metal-kit';

const share = <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 10V2M5 5l3-3 3 3M3 9v4h10V9" /></svg>;

export default function Sizes() {
  return (
    <div className="row">
      <LiquidButton size="sm">Small</LiquidButton>
      <LiquidButton>Medium</LiquidButton>
      <LiquidButton size="lg" icon={share}>Share</LiquidButton>
      <LiquidButton size="lg" variant="outline" icon={share} aria-label="Share" />
      <LiquidButton size="xl" radius={32}>Extra large</LiquidButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> share</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-token-function)"> aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-token-function)"> width</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"16"</span><span style="color:var(--code-token-function)"> height</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"16"</span><span style="color:var(--code-token-function)"> viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"0 0 16 16"</span><span style="color:var(--code-token-function)"> fill</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"none"</span><span style="color:var(--code-token-function)"> stroke</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"currentColor"</span><span style="color:var(--code-token-function)"> strokeWidth</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"1.6"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">path</span><span style="color:var(--code-token-function)"> d</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"M8 10V2M5 5l3-3 3 3M3 9v4h10V9"</span><span style="color:var(--code-foreground)"> />&#x3C;/</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-foreground)">>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Sizes</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-foreground)">>Small&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>Medium&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{share}>Share&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{share} </span><span style="color:var(--code-token-function)">aria-label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Share"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"xl"</span><span style="color:var(--code-token-function)"> radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">32</span><span style="color:var(--code-foreground)">}>Extra large&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"button-sizes.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidButton",table:{props:[{name:"onClick",type:"(e: React.MouseEvent<HTMLElement>) => unknown",required:!1,fallback:"",text:"Return a promise and the button shows it is busy, and ignores presses, until it settles."},{name:"variant",type:"'solid' | 'outline'",required:!1,fallback:"'solid'",text:"`solid` metal, or a metal `outline`."},{name:"size",type:"'sm' | 'md' | 'lg' | 'xl'",required:!1,fallback:"'md'",text:"Size of the part."},{name:"radius",type:"number",required:!1,fallback:"10",text:"Corner radius, CSS px."},{name:"icon",type:"ReactNode",required:!1,fallback:"",text:"An icon beside the label."},{name:"iconPosition",type:"'start' | 'end'",required:!1,fallback:"'end'",text:"Side of the label the icon is on."},{name:"pull",type:"boolean",required:!1,fallback:"true",text:"Hold and drag: the metal stretches after the pointer and swings back."},{name:"href",type:"string",required:!1,fallback:"",text:"Renders a link instead."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"button"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a real <code>button</code>, or a real link when you pass <code>href</code>.</li>
<li>While it waits it is marked <code>aria-busy</code>.</li>
<li>An icon alone says nothing, so give it an <code>aria-label</code>.</li>
<li>A keyboard focus ring is included.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"waiting",text:"Waiting"},{id:"sizes-and-icons",text:"Sizes and icons"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Button

A button with weight. It sinks under a press, stretches when you drag it, and shows by itself that it is busy.

\`\`\`tsx
import { LiquidButton } from 'liquid-metal-kit';

export default function Buttons() {
  return (
    <div className="row">
      <LiquidButton size="lg">Save changes</LiquidButton>
      <LiquidButton size="lg" variant="outline">Cancel</LiquidButton>
    </div>
  );
}
\`\`\`

## When to use it

- The main action of a view, as solid metal.
- Everything beside it, as an outline.
- Links that should look like buttons, with \`href\`.

Not for:

- One important action with its own stages. Use an [Action button](https://quantumkuba.github.io/liquid-metal-kit/docs/action-button.md).
- Several small actions side by side. Use a [Button group](https://quantumkuba.github.io/liquid-metal-kit/docs/button-group.md).
- Switching between views. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidButton } from 'liquid-metal-kit';

<LiquidButton size="lg" onClick={() => save()}>Save</LiquidButton>
<LiquidButton variant="outline" href="/docs">Read the docs</LiquidButton>
<LiquidButton variant="outline" aria-label="Share" icon={<ShareIcon />} />
\`\`\`

## Motion

Press it and the metal sinks about 3 px. Hold and drag, and it stretches after the pointer, then swings back when you let go. Set \`pull={false}\` to keep it still under a drag. Each movement is a spring, so a second press picks up where the first one was.

## Waiting

Return a promise from \`onClick\`. A bead of metal runs round the button and further presses are ignored until the promise settles.

\`\`\`tsx
import { LiquidButton } from 'liquid-metal-kit';

const save = () => new Promise((done) => setTimeout(done, 2400));

export default function Busy() {
  return <LiquidButton size="lg" onClick={save}>Save changes</LiquidButton>;
}
\`\`\`

## Sizes and icons

\`sm\` is 32 px high, \`md\` 40, \`lg\` 48 and \`xl\` 64. Leave out the text and the button becomes a square for its icon.

\`\`\`tsx
import { LiquidButton } from 'liquid-metal-kit';

const share = <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 10V2M5 5l3-3 3 3M3 9v4h10V9" /></svg>;

export default function Sizes() {
  return (
    <div className="row">
      <LiquidButton size="sm">Small</LiquidButton>
      <LiquidButton>Medium</LiquidButton>
      <LiquidButton size="lg" icon={share}>Share</LiquidButton>
      <LiquidButton size="lg" variant="outline" icon={share} aria-label="Share" />
      <LiquidButton size="xl" radius={32}>Extra large</LiquidButton>
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`onClick\` | \`(e: React.MouseEvent<HTMLElement>) => unknown\` |  | Return a promise and the button shows it is busy, and ignores presses, until it settles. |
| \`variant\` | \`'solid' \\| 'outline'\` | \`'solid'\` | \`solid\` metal, or a metal \`outline\`. |
| \`size\` | \`'sm' \\| 'md' \\| 'lg' \\| 'xl'\` | \`'md'\` | Size of the part. |
| \`radius\` | \`number\` | \`10\` | Corner radius, CSS px. |
| \`icon\` | \`ReactNode\` |  | An icon beside the label. |
| \`iconPosition\` | \`'start' \\| 'end'\` | \`'end'\` | Side of the label the icon is on. |
| \`pull\` | \`boolean\` | \`true\` | Hold and drag: the metal stretches after the pointer and swings back. |
| \`href\` | \`string\` |  | Renders a link instead. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidButton\` also passes on every other attribute of a \`<button>\`.

## Accessibility

- It is a real \`button\`, or a real link when you pass \`href\`.
- While it waits it is marked \`aria-busy\`.
- An icon alone says nothing, so give it an \`aria-label\`.
- A keyboard focus ring is included.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L69"};export{n as default};
