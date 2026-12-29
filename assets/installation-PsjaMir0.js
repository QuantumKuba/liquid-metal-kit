const n={slug:"installation",title:"Installation",description:"Add the package, or copy the source into your project and make it yours.",group:"Get started",also:"npm, npx, pnpm, yarn, bun, setup, Next.js, Vite, Electron",blocks:[{kind:"html",html:`<h2 id="as-a-package">As a package</h2><p>The usual choice. Updates come through npm.</p>
`},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:`<p>Works with React 18 and later, in Vite, Next.js and anything else that bundles React.</p>
<h2 id="as-source">As source</h2><p>To change the parts themselves, copy them into your project instead. This puts them in <code>src/liquid-metal</code> and tells you about the one package they need.</p>
`},{kind:"code",raw:"npx liquid-metal-kit add",html:'<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-function)">npx</span><span style="color:var(--code-token-string)"> liquid-metal-kit</span><span style="color:var(--code-token-string)"> add</span></span></code></pre>',file:""},{kind:"html",html:`<p>Import from that folder rather than from <code>liquid-metal-kit</code>. Keep <code>LICENSE</code>, <code>LICENSE-MIT</code> and <code>NOTICE</code> beside the code.</p>
<h2 id="your-first-part">Your first part</h2><p>Everything is a named export. Return the promise from <code>onClick</code> and the button shows that it is busy until the work is done.</p>
`},{kind:"code",raw:`import {
  LiquidButton, LiquidToaster, liquidToast,
} from 'liquid-metal-kit';

export function Save({ save }: { save: () => Promise<void> }) {
  return (
    <>
      <LiquidButton onClick={async () => {
        await save();
        liquidToast('Saved');
      }}>
        Save
      </LiquidButton>
      <LiquidToaster />
    </>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-foreground)">  LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidToaster</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> liquidToast</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Save</span><span style="color:var(--code-foreground)">({ save }</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-function)">save</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> Promise</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">void</span><span style="color:var(--code-foreground)">> }) {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-keyword)">async</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">        await</span><span style="color:var(--code-token-function)"> save</span><span style="color:var(--code-foreground)">();</span></span>
<span class="line"><span style="color:var(--code-token-function)">        liquidToast</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'Saved'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-foreground)">      }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        Save</span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidToaster</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"save.tsx"},{kind:"html",html:`<p><code>LiquidToaster</code> stands once in the whole app, near the root.</p>
<h2 id="on-phones">On phones</h2><p>Metal reaches a little past its own box. Near the edge of the screen that can make the page wider than the screen, and a phone then zooms out to fit it. One rule in your CSS prevents this.</p>
`},{kind:"code",raw:"html, body { overflow-x: clip; }",html:'<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-string-expression)">html</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> body</span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-constant)">overflow-x</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> clip</span><span style="color:var(--code-foreground)">; }</span></span></code></pre>',file:""},{kind:"html",html:`<h2 id="with-next-js">With Next.js</h2><p>The package can be imported from a server component. State and handlers still need a client component, so a file with an <code>onClick</code> starts with <code>&#39;use client&#39;</code>. Copied source always needs <code>&#39;use client&#39;</code> in the file that imports it.</p>
`}],toc:[{id:"as-a-package",text:"As a package"},{id:"install",text:"Install"},{id:"as-source",text:"As source"},{id:"your-first-part",text:"Your first part"},{id:"on-phones",text:"On phones"},{id:"with-next-js",text:"With Next.js"}],markdown:`# Installation

Add the package, or copy the source into your project and make it yours.

## As a package

The usual choice. Updates come through npm.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

Works with React 18 and later, in Vite, Next.js and anything else that bundles React.

## As source

To change the parts themselves, copy them into your project instead. This puts them in \`src/liquid-metal\` and tells you about the one package they need.

\`\`\`bash
npx liquid-metal-kit add
\`\`\`

Import from that folder rather than from \`liquid-metal-kit\`. Keep \`LICENSE\`, \`LICENSE-MIT\` and \`NOTICE\` beside the code.

## Your first part

Everything is a named export. Return the promise from \`onClick\` and the button shows that it is busy until the work is done.

\`\`\`tsx
import {
  LiquidButton, LiquidToaster, liquidToast,
} from 'liquid-metal-kit';

export function Save({ save }: { save: () => Promise<void> }) {
  return (
    <>
      <LiquidButton onClick={async () => {
        await save();
        liquidToast('Saved');
      }}>
        Save
      </LiquidButton>
      <LiquidToaster />
    </>
  );
}
\`\`\`

\`LiquidToaster\` stands once in the whole app, near the root.

## On phones

Metal reaches a little past its own box. Near the edge of the screen that can make the page wider than the screen, and a phone then zooms out to fit it. One rule in your CSS prevents this.

\`\`\`css
html, body { overflow-x: clip; }
\`\`\`

## With Next.js

The package can be imported from a server component. State and handlers still need a client component, so a file with an \`onClick\` starts with \`'use client'\`. Copied source always needs \`'use client'\` in the file that imports it.
`};export{n as default};
