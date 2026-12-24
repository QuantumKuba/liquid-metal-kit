const o={slug:"building-a-screen",title:"Building a screen",description:"How the parts fit together in a real form, and the few habits that keep it calm.",group:"Get started",also:"layout, form, example, tutorial",blocks:[{kind:"preview",name:"screen",raw:`import { useState } from 'react';
import { LiquidButton, LiquidCard, LiquidInput, LiquidSelect, LiquidSwitch, liquidToast } from 'liquid-metal-kit';

const ROLES = [{ value: 'read', label: 'Can read' }, { value: 'edit', label: 'Can edit' }];

export default function InvitePeople() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<string | null>('read');
  const [notify, setNotify] = useState(true);
  return (
    <LiquidCard style={{ width: 'min(400px, 100%)' }}>
      <form className="col" onSubmit={(e) => { e.preventDefault(); liquidToast('Invite sent', { description: email }); setEmail(''); }}>
        <h3>Invite someone</h3>
        <LiquidInput label="Email" type="email" required value={email} onChange={setEmail} />
        <LiquidSelect label="Role" options={ROLES} value={role} onChange={setRole} />
        <div className="row apart">
          <span aria-hidden="true">Send them a message</span>
          <LiquidSwitch label="Send them a message" checked={notify} onChange={setNotify} />
        </div>
        <LiquidButton size="lg" type="submit">Send invite</LiquidButton>
      </form>
    </LiquidCard>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidCard</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidInput</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidSelect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidSwitch</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> liquidToast } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> ROLES</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'read'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Can read'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'edit'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Can edit'</span><span style="color:var(--code-foreground)"> }];</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> InvitePeople</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">email</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setEmail</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">''</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">role</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setRole</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">string</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-constant)"> null</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'read'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">notify</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setNotify</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(400px, 100%)'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">form</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> onSubmit</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(e) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-constant)">e</span><span style="color:var(--code-token-function)">.preventDefault</span><span style="color:var(--code-foreground)">(); </span><span style="color:var(--code-token-function)">liquidToast</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'Invite sent'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { description</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> email }); </span><span style="color:var(--code-token-function)">setEmail</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">''</span><span style="color:var(--code-foreground)">); }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Invite someone&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidInput</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Email"</span><span style="color:var(--code-token-function)"> type</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"email"</span><span style="color:var(--code-token-function)"> required</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{email} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setEmail} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSelect</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Role"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">ROLES</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{role} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setRole} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row apart"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-foreground)">>Send them a message&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSwitch</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Send them a message"</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{notify} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setNotify} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> type</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"submit"</span><span style="color:var(--code-foreground)">>Send invite&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">form</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"screen.tsx",tall:!0},{kind:"html",html:`<h2 id="fields-are-controlled">Fields are controlled</h2><p>Pass the value and a function that receives the new one. You get the value itself, not an event.</p>
`},{kind:"code",raw:`const [email, setEmail] = useState('');

<LiquidInput label="Email" value={email} onChange={setEmail} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">email</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setEmail</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">''</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidInput</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Email"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{email} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setEmail} /></span></span></code></pre>`,file:""},{kind:"html",html:`<h2 id="labels-are-required">Labels are required</h2><p>Where a part has a <code>label</code>, TypeScript asks you for it. It is the name a screen reader says. A button with only an icon needs an <code>aria-label</code>.</p>
<h2 id="let-buttons-do-the-waiting">Let buttons do the waiting</h2><p>Return a promise from <code>onClick</code>, <code>onAction</code> or <code>onConfirm</code>. The part stays busy and ignores further presses until it settles, so you need no loading state of your own.</p>
<h2 id="give-big-surfaces-a-height">Give big surfaces a height</h2><p><a href="/liquid-metal-kit/docs/wave/">Wave</a>, <a href="/liquid-metal-kit/docs/drops/">Drops</a> and the effects fill the box you give them. Without a height there is nothing to fill.</p>
<h2 id="which-part-to-use">Which part to use</h2><div class="table"><table><thead><tr><th>Need</th><th>Use</th></tr></thead><tbody><tr><td>Press to do something</td><td><a href="/liquid-metal-kit/docs/button/">Button</a></td></tr><tr><td>One important action that takes time</td><td><a href="/liquid-metal-kit/docs/action-button/">Action button</a></td></tr><tr><td>A dangerous action</td><td><a href="/liquid-metal-kit/docs/slide-to-confirm/">Slide to confirm</a>, or a <a href="/liquid-metal-kit/docs/dialog/">Dialog</a> with <code>alert</code></td></tr><tr><td>A few related actions</td><td><a href="/liquid-metal-kit/docs/button-group/">Button group</a></td></tr><tr><td>Many actions, or settings behind a button</td><td><a href="/liquid-metal-kit/docs/menu/">Menu</a></td></tr><tr><td>Pick one of 2 to 5</td><td><a href="/liquid-metal-kit/docs/tabs/">Tabs</a></td></tr><tr><td>Pick one from a longer list</td><td><a href="/liquid-metal-kit/docs/select/">Select</a></td></tr><tr><td>The main sections of an app</td><td><a href="/liquid-metal-kit/docs/tab-bar/">Tab bar</a></td></tr><tr><td>Say that something happened</td><td><a href="/liquid-metal-kit/docs/toast/">Toast</a></td></tr><tr><td>Show how far along it is</td><td><a href="/liquid-metal-kit/docs/progress/">Progress ring</a> or <a href="/liquid-metal-kit/docs/bar/">Progress bar</a></td></tr><tr><td>Change one view into another</td><td><a href="/liquid-metal-kit/docs/wave/">Wave</a></td></tr><tr><td>Change the whole page</td><td><a href="/liquid-metal-kit/docs/page-turn/">Page turn</a></td></tr></tbody></table></div>`}],toc:[{id:"fields-are-controlled",text:"Fields are controlled"},{id:"labels-are-required",text:"Labels are required"},{id:"let-buttons-do-the-waiting",text:"Let buttons do the waiting"},{id:"give-big-surfaces-a-height",text:"Give big surfaces a height"},{id:"which-part-to-use",text:"Which part to use"}],markdown:`# Building a screen

How the parts fit together in a real form, and the few habits that keep it calm.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidCard, LiquidInput, LiquidSelect, LiquidSwitch, liquidToast } from 'liquid-metal-kit';

const ROLES = [{ value: 'read', label: 'Can read' }, { value: 'edit', label: 'Can edit' }];

export default function InvitePeople() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<string | null>('read');
  const [notify, setNotify] = useState(true);
  return (
    <LiquidCard style={{ width: 'min(400px, 100%)' }}>
      <form className="col" onSubmit={(e) => { e.preventDefault(); liquidToast('Invite sent', { description: email }); setEmail(''); }}>
        <h3>Invite someone</h3>
        <LiquidInput label="Email" type="email" required value={email} onChange={setEmail} />
        <LiquidSelect label="Role" options={ROLES} value={role} onChange={setRole} />
        <div className="row apart">
          <span aria-hidden="true">Send them a message</span>
          <LiquidSwitch label="Send them a message" checked={notify} onChange={setNotify} />
        </div>
        <LiquidButton size="lg" type="submit">Send invite</LiquidButton>
      </form>
    </LiquidCard>
  );
}
\`\`\`

## Fields are controlled

Pass the value and a function that receives the new one. You get the value itself, not an event.

\`\`\`tsx
const [email, setEmail] = useState('');

<LiquidInput label="Email" value={email} onChange={setEmail} />
\`\`\`

## Labels are required

Where a part has a \`label\`, TypeScript asks you for it. It is the name a screen reader says. A button with only an icon needs an \`aria-label\`.

## Let buttons do the waiting

Return a promise from \`onClick\`, \`onAction\` or \`onConfirm\`. The part stays busy and ignores further presses until it settles, so you need no loading state of your own.

## Give big surfaces a height

[Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md), [Drops](https://quantumkuba.github.io/liquid-metal-kit/docs/drops.md) and the effects fill the box you give them. Without a height there is nothing to fill.

## Which part to use

| Need | Use |
| --- | --- |
| Press to do something | [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md) |
| One important action that takes time | [Action button](https://quantumkuba.github.io/liquid-metal-kit/docs/action-button.md) |
| A dangerous action | [Slide to confirm](https://quantumkuba.github.io/liquid-metal-kit/docs/slide-to-confirm.md), or a [Dialog](https://quantumkuba.github.io/liquid-metal-kit/docs/dialog.md) with \`alert\` |
| A few related actions | [Button group](https://quantumkuba.github.io/liquid-metal-kit/docs/button-group.md) |
| Many actions, or settings behind a button | [Menu](https://quantumkuba.github.io/liquid-metal-kit/docs/menu.md) |
| Pick one of 2 to 5 | [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md) |
| Pick one from a longer list | [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md) |
| The main sections of an app | [Tab bar](https://quantumkuba.github.io/liquid-metal-kit/docs/tab-bar.md) |
| Say that something happened | [Toast](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md) |
| Show how far along it is | [Progress ring](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md) or [Progress bar](https://quantumkuba.github.io/liquid-metal-kit/docs/bar.md) |
| Change one view into another | [Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md) |
| Change the whole page | [Page turn](https://quantumkuba.github.io/liquid-metal-kit/docs/page-turn.md) |
`};export{o as default};
