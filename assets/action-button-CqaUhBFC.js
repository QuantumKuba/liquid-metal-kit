const o={slug:"action-button",title:"Action button",description:"One async action with its stages. The arrow floats beside it as a drop of its own, and melts in when pressed.",component:"LiquidActionButton",group:"Actions",also:"async button, loading button, submit, promise, spinner",blocks:[{kind:"preview",name:"action-button",raw:`import { LiquidActionButton } from 'liquid-metal-kit';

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
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"action-button.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The arrow sits a few pixels away and leans out when you come near. On a press it runs into the button and the two become one body. The button draws in to fit its new label, which arrives letter by letter out of a blur, and a bead sets off round the rim from the place the drop went in. When the work succeeds the whole piece swells once and a check draws itself. After <code>resetAfter</code> the drop splits off again.</p>
<h2 id="split-it-off-yourself">Split it off yourself</h2><p>With <code>resetAfter={0}</code> the two stay joined after a success. Change <code>resetKey</code> and the drop springs out again, ready for the next press.</p>
`},{kind:"preview",name:"action-button-pay",raw:`import { useState } from 'react';
import { LiquidActionButton, LiquidButton } from 'liquid-metal-kit';

const pay = () => new Promise((done) => setTimeout(done, 1400));

// The price and the button side by side. \`resetKey\` splits the drop off again for the next order.
export default function Pay() {
  const [order, setOrder] = useState(0), [paid, setPaid] = useState(false);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <b style={{ fontSize: 40, letterSpacing: '-.02em' }}>{paid ? 'Paid' : '$48.00'}</b>
      <LiquidActionButton resetKey={order} resetAfter={0} material="gold" pendingLabel="Paying" successLabel="Paid" onAction={() => pay().then(() => setPaid(true))}>
        Pay now
      </LiquidActionButton>
      {paid
        ? <LiquidButton size="sm" variant="outline" onClick={() => { setPaid(false); setOrder(order + 1); }}>Back to the order</LiquidButton>
        : <span className="soft">Two tickets, Friday at 20:00</span>}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidActionButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-function)"> pay</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-keyword)"> new</span><span style="color:var(--code-token-constant)"> Promise</span><span style="color:var(--code-foreground)">((done) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1400</span><span style="color:var(--code-foreground)">));</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The price and the button side by side. \`resetKey\` splits the drop off again for the next order.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Pay</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">order</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setOrder</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">paid</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setPaid</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 20</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 40</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> letterSpacing</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '-.02em'</span><span style="color:var(--code-foreground)"> }}>{paid </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'Paid'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> '$48.00'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> resetKey</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{order} </span><span style="color:var(--code-token-function)">resetAfter</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-token-function)"> pendingLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Paying"</span><span style="color:var(--code-token-function)"> successLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Paid"</span><span style="color:var(--code-token-function)"> onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> pay</span><span style="color:var(--code-foreground)">()</span><span style="color:var(--code-token-function)">.then</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setPaid</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">))}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        Pay now</span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {paid</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">        ?</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-function)">setPaid</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">); </span><span style="color:var(--code-token-function)">setOrder</span><span style="color:var(--code-foreground)">(order </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-foreground)">); }}>Back to the order&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-token-keyword)">        :</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"soft"</span><span style="color:var(--code-foreground)">>Two tickets, Friday at 20:00&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">>}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"action-button-pay.tsx"},{kind:"html",html:`<h2 id="sizes-and-icons">Sizes and icons</h2><p><code>icon</code> replaces the arrow in the drop.</p>
`},{kind:"preview",name:"action-button-sizes",raw:`import { LiquidActionButton } from 'liquid-metal-kit';

const wait = () => new Promise((done) => setTimeout(done, 1200));
const up = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M4 7l4-4 4 4" /></svg>;

// Three sizes, three metals, and a drop with an icon of its own.
export default function Sizes() {
  return (
    <div className="row" style={{ gap: 28 }}>
      <LiquidActionButton size="md" material="graphite" onAction={wait} pendingLabel="Sending" successLabel="Sent">Send</LiquidActionButton>
      <LiquidActionButton size="lg" icon={up} onAction={wait} pendingLabel="Uploading" successLabel="Uploaded">Upload</LiquidActionButton>
      <LiquidActionButton size="xl" material="chromatic" onAction={wait} pendingLabel="Launching" successLabel="Launched">Launch</LiquidActionButton>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidActionButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-function)"> wait</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-keyword)"> new</span><span style="color:var(--code-token-constant)"> Promise</span><span style="color:var(--code-foreground)">((done) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1200</span><span style="color:var(--code-foreground)">));</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> up</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-token-function)"> aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-token-function)"> width</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"18"</span><span style="color:var(--code-token-function)"> height</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"18"</span><span style="color:var(--code-token-function)"> viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"0 0 16 16"</span><span style="color:var(--code-token-function)"> fill</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"none"</span><span style="color:var(--code-token-function)"> stroke</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"currentColor"</span><span style="color:var(--code-token-function)"> strokeWidth</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"1.75"</span><span style="color:var(--code-token-function)"> strokeLinecap</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"round"</span><span style="color:var(--code-token-function)"> strokeLinejoin</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"round"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">path</span><span style="color:var(--code-token-function)"> d</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"M8 13V3M4 7l4-4 4 4"</span><span style="color:var(--code-foreground)"> />&#x3C;/</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-foreground)">>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Three sizes, three metals, and a drop with an icon of its own.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Sizes</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 28</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"md"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"graphite"</span><span style="color:var(--code-token-function)"> onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{wait} </span><span style="color:var(--code-token-function)">pendingLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Sending"</span><span style="color:var(--code-token-function)"> successLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Sent"</span><span style="color:var(--code-foreground)">>Send&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{up} </span><span style="color:var(--code-token-function)">onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{wait} </span><span style="color:var(--code-token-function)">pendingLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Uploading"</span><span style="color:var(--code-token-function)"> successLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Uploaded"</span><span style="color:var(--code-foreground)">>Upload&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"xl"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-token-function)"> onAction</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{wait} </span><span style="color:var(--code-token-function)">pendingLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Launching"</span><span style="color:var(--code-token-function)"> successLabel</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Launched"</span><span style="color:var(--code-foreground)">>Launch&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidActionButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"action-button-sizes.tsx"},{kind:"html",html:`<h2 id="when-it-fails">When it fails</h2><p>If the promise rejects, the button shows <code>errorLabel</code> and can be pressed again. The error goes to <code>onActionError</code>.</p>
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
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"split-it-off-yourself",text:"Split it off yourself"},{id:"sizes-and-icons",text:"Sizes and icons"},{id:"when-it-fails",text:"When it fails"},{id:"turning-the-page",text:"Turning the page"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Action button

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

The arrow sits a few pixels away and leans out when you come near. On a press it runs into the button and the two become one body. The button draws in to fit its new label, which arrives letter by letter out of a blur, and a bead sets off round the rim from the place the drop went in. When the work succeeds the whole piece swells once and a check draws itself. After \`resetAfter\` the drop splits off again.

## Split it off yourself

With \`resetAfter={0}\` the two stay joined after a success. Change \`resetKey\` and the drop springs out again, ready for the next press.

\`\`\`tsx
import { useState } from 'react';
import { LiquidActionButton, LiquidButton } from 'liquid-metal-kit';

const pay = () => new Promise((done) => setTimeout(done, 1400));

// The price and the button side by side. \`resetKey\` splits the drop off again for the next order.
export default function Pay() {
  const [order, setOrder] = useState(0), [paid, setPaid] = useState(false);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <b style={{ fontSize: 40, letterSpacing: '-.02em' }}>{paid ? 'Paid' : '$48.00'}</b>
      <LiquidActionButton resetKey={order} resetAfter={0} material="gold" pendingLabel="Paying" successLabel="Paid" onAction={() => pay().then(() => setPaid(true))}>
        Pay now
      </LiquidActionButton>
      {paid
        ? <LiquidButton size="sm" variant="outline" onClick={() => { setPaid(false); setOrder(order + 1); }}>Back to the order</LiquidButton>
        : <span className="soft">Two tickets, Friday at 20:00</span>}
    </div>
  );
}
\`\`\`

## Sizes and icons

\`icon\` replaces the arrow in the drop.

\`\`\`tsx
import { LiquidActionButton } from 'liquid-metal-kit';

const wait = () => new Promise((done) => setTimeout(done, 1200));
const up = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M4 7l4-4 4 4" /></svg>;

// Three sizes, three metals, and a drop with an icon of its own.
export default function Sizes() {
  return (
    <div className="row" style={{ gap: 28 }}>
      <LiquidActionButton size="md" material="graphite" onAction={wait} pendingLabel="Sending" successLabel="Sent">Send</LiquidActionButton>
      <LiquidActionButton size="lg" icon={up} onAction={wait} pendingLabel="Uploading" successLabel="Uploaded">Upload</LiquidActionButton>
      <LiquidActionButton size="xl" material="chromatic" onAction={wait} pendingLabel="Launching" successLabel="Launched">Launch</LiquidActionButton>
    </div>
  );
}
\`\`\`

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
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L143"};export{o as default};
