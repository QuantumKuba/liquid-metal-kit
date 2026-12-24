const o={slug:"dialog",title:"Dialog",description:"A pane that wells up from what was pressed, over a dimmed page.",component:"LiquidDialog",group:"Surfaces",also:"modal, alert, confirm, sheet, drawer, overlay",blocks:[{kind:"preview",name:"dialog",raw:`import { useState } from 'react';
import { LiquidButton, LiquidDialog, LiquidInput } from 'liquid-metal-kit';

export default function Rename() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Spring launch');
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Rename project</LiquidButton>
      <LiquidDialog open={open} onClose={() => setOpen(false)} title="Rename project">
        {(close) => (
          <div className="col">
            <LiquidInput label="Name" value={name} onChange={setName} />
            <LiquidButton onClick={close}>Save name</LiquidButton>
          </div>
        )}
      </LiquidDialog>
    </>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDialog</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidInput } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Rename</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">open</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setOpen</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setName</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'Spring launch'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">)}>Rename project&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDialog</span><span style="color:var(--code-token-function)"> open</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{open} </span><span style="color:var(--code-token-function)">onClose</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">)} </span><span style="color:var(--code-token-function)">title</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Rename project"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        {(close) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-constant)">LiquidInput</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Name"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setName} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{close}>Save name&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        )}</span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDialog</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"dialog.tsx"},{kind:"use",yes:["A short task that needs full attention, such as a new name.","A question that must be answered, with <code>alert</code>."],no:['Good news. Use a <a href="/liquid-metal-kit/docs/toast/">Toast</a>.','A quick extra beside a button. Use a <a href="/liquid-metal-kit/docs/popover/">Popover</a>.',"Long forms. Give them a page."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidDialog, LiquidButton } from 'liquid-metal-kit';

<LiquidDialog open={open} onClose={() => setOpen(false)} title="Delete this topic?" alert>
  {(close) => <LiquidButton onClick={close}>Keep it</LiquidButton>}
</LiquidDialog>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDialog</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidDialog</span><span style="color:var(--code-token-function)"> open</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{open} </span><span style="color:var(--code-token-function)">onClose</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">)} </span><span style="color:var(--code-token-function)">title</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Delete this topic?"</span><span style="color:var(--code-token-function)"> alert</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  {(close) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{close}>Keep it&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>}</span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDialog</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"dialog.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>It grows from the edge nearest to what you pressed, as a drop that spreads into the pane. Closing it draws the metal back the same way.</p>
<h2 id="when-it-must-be-answered">When it must be answered</h2><p>With <code>alert</code>, pressing outside does nothing. Name what will happen in the title, and let the buttons say what they do.</p>
`},{kind:"preview",name:"dialog-alert",raw:`import { useState } from 'react';
import { LiquidButton, LiquidDialog } from 'liquid-metal-kit';

export default function Delete() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Delete project</LiquidButton>
      <LiquidDialog alert open={open} onClose={() => setOpen(false)} title="Delete this project?">
        {(close) => (
          <>
            <p>Its 14 files go with it.</p>
            <div className="row" style={{ marginTop: 20 }}>
              <LiquidButton variant="outline" onClick={close}>Keep it</LiquidButton>
              <LiquidButton onClick={close}>Delete project</LiquidButton>
            </div>
          </>
        )}
      </LiquidDialog>
    </>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDialog } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Delete</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">open</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setOpen</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">)}>Delete project&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDialog</span><span style="color:var(--code-token-function)"> alert</span><span style="color:var(--code-token-function)"> open</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{open} </span><span style="color:var(--code-token-function)">onClose</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">)} </span><span style="color:var(--code-token-function)">title</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Delete this project?"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        {(close) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>Its 14 files go with it.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ marginTop</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 20</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">              &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{close}>Keep it&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">              &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{close}>Delete project&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;/></span></span>
<span class="line"><span style="color:var(--code-foreground)">        )}</span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDialog</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"dialog-alert.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidDialog",table:{props:[{name:"open",type:"boolean",required:!0,fallback:"",text:"Whether it is open."},{name:"onClose",type:"() => void",required:!0,fallback:"",text:"Called when it asks to close."},{name:"title",type:"ReactNode",required:!0,fallback:"",text:"The heading."},{name:"children",type:"ReactNode | ((close: () => void) => ReactNode)",required:!0,fallback:"",text:"What it holds."},{name:"alert",type:"boolean",required:!1,fallback:"",text:"Must be answered: pressing outside does nothing, and it is announced as an alert."},{name:"dim",type:"number",required:!1,fallback:"",text:"How dark the page behind goes, 0..1."},{name:"width",type:"number",required:!1,fallback:"",text:"Width, CSS px."},{name:"radius",type:"number",required:!1,fallback:"",text:"Corner radius, CSS px."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:null}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is the browser&#39;s own modal <code>dialog</code>, so the page behind it is out of reach.</li>
<li>The title names it, and <code>alert</code> makes it an <code>alertdialog</code>.</li>
<li>Escape closes it, also with <code>alert</code>. Focus goes back to what opened it.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"when-it-must-be-answered",text:"When it must be answered"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Dialog

A pane that wells up from what was pressed, over a dimmed page.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidDialog, LiquidInput } from 'liquid-metal-kit';

export default function Rename() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Spring launch');
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Rename project</LiquidButton>
      <LiquidDialog open={open} onClose={() => setOpen(false)} title="Rename project">
        {(close) => (
          <div className="col">
            <LiquidInput label="Name" value={name} onChange={setName} />
            <LiquidButton onClick={close}>Save name</LiquidButton>
          </div>
        )}
      </LiquidDialog>
    </>
  );
}
\`\`\`

## When to use it

- A short task that needs full attention, such as a new name.
- A question that must be answered, with \`alert\`.

Not for:

- Good news. Use a [Toast](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md).
- A quick extra beside a button. Use a [Popover](https://quantumkuba.github.io/liquid-metal-kit/docs/popover.md).
- Long forms. Give them a page.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidDialog, LiquidButton } from 'liquid-metal-kit';

<LiquidDialog open={open} onClose={() => setOpen(false)} title="Delete this topic?" alert>
  {(close) => <LiquidButton onClick={close}>Keep it</LiquidButton>}
</LiquidDialog>
\`\`\`

## Motion

It grows from the edge nearest to what you pressed, as a drop that spreads into the pane. Closing it draws the metal back the same way.

## When it must be answered

With \`alert\`, pressing outside does nothing. Name what will happen in the title, and let the buttons say what they do.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidDialog } from 'liquid-metal-kit';

export default function Delete() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Delete project</LiquidButton>
      <LiquidDialog alert open={open} onClose={() => setOpen(false)} title="Delete this project?">
        {(close) => (
          <>
            <p>Its 14 files go with it.</p>
            <div className="row" style={{ marginTop: 20 }}>
              <LiquidButton variant="outline" onClick={close}>Keep it</LiquidButton>
              <LiquidButton onClick={close}>Delete project</LiquidButton>
            </div>
          </>
        )}
      </LiquidDialog>
    </>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`open\` (required) | \`boolean\` |  | Whether it is open. |
| \`onClose\` (required) | \`() => void\` |  | Called when it asks to close. |
| \`title\` (required) | \`ReactNode\` |  | The heading. |
| \`children\` (required) | \`ReactNode \\| ((close: () => void) => ReactNode)\` |  | What it holds. |
| \`alert\` | \`boolean\` |  | Must be answered: pressing outside does nothing, and it is announced as an alert. |
| \`dim\` | \`number\` |  | How dark the page behind goes, 0..1. |
| \`width\` | \`number\` |  | Width, CSS px. |
| \`radius\` | \`number\` |  | Corner radius, CSS px. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

## Accessibility

- It is the browser's own modal \`dialog\`, so the page behind it is out of reach.
- The title names it, and \`alert\` makes it an \`alertdialog\`.
- Escape closes it, also with \`alert\`. Focus goes back to what opened it.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/overlays.tsx#L406"};export{o as default};
