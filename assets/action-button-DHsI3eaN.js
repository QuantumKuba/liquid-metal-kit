const n={slug:"action-button",title:"Action button",description:"One async action with its stages. The arrow floats beside it as a drop of its own, and melts in when pressed.",component:"LiquidActionButton",group:"Actions",also:"async button, loading button, submit, promise, spinner",blocks:[{kind:"preview",name:"action-button",raw:`import { LiquidActionButton } from 'liquid-metal-kit';

const publish = () => new Promise((done) => setTimeout(done, 1800));

export default function Publish() {
  return (
    <LiquidActionButton onAction={publish} pendingLabel="Publishing" successLabel="Published">
      Publish page
    </LiquidActionButton>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidActionButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-function)"> publish</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-keyword)"> new</span><span style="color:var(--code-token-constant)"> Promise</span><span style="color:var(--code-foreground)">((done) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1800</span><span style="color:var(--code-foreground)">));</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Publish</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{publish} </span><span style="color:var(--code-token-function)">pendingLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Publishing"</span><span style="color:var(--code-token-function)"> successLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Published"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      Publish page</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"action-button.tsx"},{kind:"use",yes:["The one action a page is there for, such as publish, pay or send.","An action that opens the next page once it is done."],no:['Everyday buttons. Use a <a href="/liquid-metal-kit/docs/button/">Button</a>.','Something that cannot be undone. Use <a href="/liquid-metal-kit/docs/slide-to-confirm/">Slide to confirm</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidActionButton } from 'liquid-metal-kit';

<LiquidActionButton onAction={() => save()} pendingLabel="Saving" successLabel="Saved" errorLabel="Try again">
  Save changes
</LiquidActionButton>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidActionButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> save</span><span style="color:var(--code-foreground)">()} </span><span style="color:var(--code-token-function)">pendingLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Saving"</span><span style="color:var(--code-token-function)"> successLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Saved"</span><span style="color:var(--code-token-function)"> errorLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Try again"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  Save changes</span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"action-button.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The arrow sits a few pixels away and leans out when you come near. On a press it runs into the button and the two become one body, with a bead circling while the work runs. When it succeeds the whole piece swells once, and after <code>resetAfter</code> the drop splits off again.</p>
<h2 id="when-it-fails">When it fails</h2><p>If the promise rejects, the button shows <code>errorLabel</code> and can be pressed again. The error goes to <code>onActionError</code>.</p>
`},{kind:"preview",name:"action-button-error",raw:`import { LiquidActionButton } from 'liquid-metal-kit';

async function connect() {
  await new Promise((done) => setTimeout(done, 1200));
  throw new Error('No connection');
}

export default function Failing() {
  return (
    <LiquidActionButton onAction={connect} onActionError={() => {}} pendingLabel="Connecting" errorLabel="Try again">
      Connect
    </LiquidActionButton>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidActionButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">async</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> connect</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  await</span><span style="color:var(--code-token-keyword)"> new</span><span style="color:var(--code-token-constant)"> Promise</span><span style="color:var(--code-foreground)">((done) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1200</span><span style="color:var(--code-foreground)">));</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  throw</span><span style="color:var(--code-token-keyword)"> new</span><span style="color:var(--code-token-function)"> Error</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'No connection'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Failing</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{connect} </span><span style="color:var(--code-token-function)">onActionError</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {}} </span><span style="color:var(--code-token-function)">pendingLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Connecting"</span><span style="color:var(--code-token-function)"> errorLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Try again"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      Connect</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"action-button-error.tsx"},{kind:"html",html:`<h2 id="turning-the-page">Turning the page</h2><p>Give it <code>flood</code> and the page turns once the action has succeeded. Add a <code>wave</code> to choose how. <a href="/liquid-metal-kit/docs/page-turn/">Page turn</a> explains <code>change</code>.</p>
`},{kind:"code",raw:`<LiquidActionButton onAction={load} flood={{ change: () => flushSync(showResults), wave: 'sweep' }}>
  See the results
</LiquidActionButton>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{load} </span><span style="color:var(--code-token-function)">flood</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ </span><span style="color:var(--code-token-function)">change</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> flushSync</span><span style="color:var(--code-foreground)">(showResults)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> wave</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'sweep'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">  See the results</span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:""},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidActionButton",table:{props:[{name:"children",type:"ReactNode",required:!0,fallback:"",text:"What it holds."},{name:"onAction",type:"() => unknown",required:!0,fallback:"",text:"Runs on press. Return a promise to stay busy until it settles."},{name:"onActionError",type:"(error: unknown) => void",required:!1,fallback:"",text:"Called with the error when the action fails."},{name:"pendingLabel",type:"ReactNode",required:!1,fallback:"",text:"Shown while it works."},{name:"successLabel",type:"ReactNode",required:!1,fallback:"",text:"Shown once it is done."},{name:"errorLabel",type:"ReactNode",required:!1,fallback:"",text:"Shown when it fails."},{name:"resetAfter",type:"number",required:!1,fallback:"2200",text:"ms after a success before the drop splits off again. 0 stays done."},{name:"resetKey",type:"unknown",required:!1,fallback:"",text:"Change it to return to the start."},{name:"icon",type:"ReactNode",required:!1,fallback:"",text:"An icon beside the label."},{name:"size",type:"'sm' | 'md' | 'lg' | 'xl'",required:!1,fallback:"'lg'",text:"Size of the part."},{name:"flood",type:"LiquidTurn",required:!1,fallback:"",text:"Turn the page behind a flood of metal once the action succeeds."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"button"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>Each stage is announced as its label changes.</li>
<li>While it works it is marked <code>aria-busy</code>, and more presses do nothing.</li>
<li>The arrow is decoration and hidden from screen readers.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"when-it-fails",text:"When it fails"},{id:"turning-the-page",text:"Turning the page"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Action button

One async action with its stages. The arrow floats beside it as a drop of its own, and melts in when pressed.

\`\`\`tsx
import { LiquidActionButton } from 'liquid-metal-kit';

const publish = () => new Promise((done) => setTimeout(done, 1800));

export default function Publish() {
  return (
    <LiquidActionButton onAction={publish} pendingLabel="Publishing" successLabel="Published">
      Publish page
    </LiquidActionButton>
  );
}
\`\`\`

## When to use it

- The one action a page is there for, such as publish, pay or send.
- An action that opens the next page once it is done.

Not for:

- Everyday buttons. Use a [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md).
- Something that cannot be undone. Use [Slide to confirm](https://quantumkuba.github.io/liquid-metal-kit/docs/slide-to-confirm.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidActionButton } from 'liquid-metal-kit';

<LiquidActionButton onAction={() => save()} pendingLabel="Saving" successLabel="Saved" errorLabel="Try again">
  Save changes
</LiquidActionButton>
\`\`\`

## Motion

The arrow sits a few pixels away and leans out when you come near. On a press it runs into the button and the two become one body, with a bead circling while the work runs. When it succeeds the whole piece swells once, and after \`resetAfter\` the drop splits off again.

## When it fails

If the promise rejects, the button shows \`errorLabel\` and can be pressed again. The error goes to \`onActionError\`.

\`\`\`tsx
import { LiquidActionButton } from 'liquid-metal-kit';

async function connect() {
  await new Promise((done) => setTimeout(done, 1200));
  throw new Error('No connection');
}

export default function Failing() {
  return (
    <LiquidActionButton onAction={connect} onActionError={() => {}} pendingLabel="Connecting" errorLabel="Try again">
      Connect
    </LiquidActionButton>
  );
}
\`\`\`

## Turning the page

Give it \`flood\` and the page turns once the action has succeeded. Add a \`wave\` to choose how. [Page turn](https://quantumkuba.github.io/liquid-metal-kit/docs/page-turn.md) explains \`change\`.

\`\`\`tsx
<LiquidActionButton onAction={load} flood={{ change: () => flushSync(showResults), wave: 'sweep' }}>
  See the results
</LiquidActionButton>
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` (required) | \`ReactNode\` |  | What it holds. |
| \`onAction\` (required) | \`() => unknown\` |  | Runs on press. Return a promise to stay busy until it settles. |
| \`onActionError\` | \`(error: unknown) => void\` |  | Called with the error when the action fails. |
| \`pendingLabel\` | \`ReactNode\` |  | Shown while it works. |
| \`successLabel\` | \`ReactNode\` |  | Shown once it is done. |
| \`errorLabel\` | \`ReactNode\` |  | Shown when it fails. |
| \`resetAfter\` | \`number\` | \`2200\` | ms after a success before the drop splits off again. 0 stays done. |
| \`resetKey\` | \`unknown\` |  | Change it to return to the start. |
| \`icon\` | \`ReactNode\` |  | An icon beside the label. |
| \`size\` | \`'sm' \\| 'md' \\| 'lg' \\| 'xl'\` | \`'lg'\` | Size of the part. |
| \`flood\` | \`LiquidTurn\` |  | Turn the page behind a flood of metal once the action succeeds. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidActionButton\` also passes on every other attribute of a \`<button>\`.

## Accessibility

- Each stage is announced as its label changes.
- While it works it is marked \`aria-busy\`, and more presses do nothing.
- The arrow is decoration and hidden from screen readers.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L142"};export{n as default};
