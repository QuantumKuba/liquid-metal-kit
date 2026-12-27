const o={slug:"splash",title:"Splash",description:"A press throws drops of metal out from under the finger. Wrap anything that is pressed.",component:"LiquidSplash",group:"Droplets",also:"droplets, burst, particles, confetti, click effect",blocks:[{kind:"preview",name:"splash",raw:`import { LiquidButton, LiquidSplash } from 'liquid-metal-kit';

export default function Press() {
  return (
    <LiquidSplash>
      <LiquidButton size="lg">Press me</LiquidButton>
    </LiquidSplash>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidSplash } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Press</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-foreground)">>Press me&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"splash.tsx"},{kind:"use",yes:["The one press that deserves an answer: add to cart, like, send.","A moment that lands without a press, such as a task being ticked off. Use <code>splashKey</code>."],no:["Every button on the page. Keep it for one or two.","Something destructive. A splash reads as a small celebration."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidSplash, LiquidButton } from 'liquid-metal-kit';

<LiquidSplash><LiquidButton onClick={save}>Save</LiquidButton></LiquidSplash>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidSplash</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{save}>Save&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"splash.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The drops leave the place the press landed as one piece and tear apart as they go. They slow in the air, sink a little, and shrink away within about a second. Press again while they are flying and more join them.</p>
<h2 id="without-a-press">Without a press</h2><p>Change <code>splashKey</code> and it splashes from its middle. Here each box splashes when it becomes checked, and <code>press={false}</code> keeps the press itself quiet.</p>
`},{kind:"preview",name:"splash-key",raw:`import { useState } from 'react';
import { LiquidCheckbox, LiquidSplash } from 'liquid-metal-kit';

const TASKS = ['Cast the mould', 'Pour the metal', 'Let it cool'];

// No press here: each box splashes from its middle when it becomes checked.
export default function Tasks() {
  const [done, setDone] = useState([true, false, false]);
  return (
    <div className="col" style={{ gap: 6 }}>
      {TASKS.map((task, i) => (
        <LiquidSplash key={task} press={false} splashKey={done[i]} count={done[i] ? 7 : 0} reach={46} drop={8} style={{ display: 'block' }}>
          <LiquidCheckbox checked={done[i]} onChange={(on) => setDone(done.map((d, k) => (k === i ? on : d)))}>{task}</LiquidCheckbox>
        </LiquidSplash>
      ))}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCheckbox</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidSplash } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> TASKS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Cast the mould'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Pour the metal'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Let it cool'</span><span style="color:var(--code-foreground)">];</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// No press here: each box splashes from its middle when it becomes checked.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Tasks</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setDone</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">([</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> false</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> false</span><span style="color:var(--code-foreground)">]);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 6</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {</span><span style="color:var(--code-token-constant)">TASKS</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">((task</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> i) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{task} </span><span style="color:var(--code-token-function)">press</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">splashKey</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done[i]} </span><span style="color:var(--code-token-function)">count</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done[i] </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-constant)"> 7</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">reach</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">46</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">drop</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">8</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ display</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'block'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-token-function)"> checked</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done[i]} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(on) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">done</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">((d</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> k) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (k </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-foreground)"> i </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-foreground)"> on </span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> d)))}>{task}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCheckbox</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      ))}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"splash-key.tsx"},{kind:"html",html:`<h2 id="around-anything">Around anything</h2><p>It takes any element. <code>count</code>, <code>reach</code> and <code>drop</code> set how many drops, how far they fly and how large they are.</p>
`},{kind:"preview",name:"splash-any",raw:`import { LiquidCard, LiquidSplash } from 'liquid-metal-kit';

// It wraps anything, and the drops start where the press lands. Try the corners.
export default function Anywhere() {
  return (
    <div className="row" style={{ gap: 24 }}>
      <LiquidSplash count={14} reach={110} drop={16} material="gold">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>Gold, and plenty</h3><p>Fourteen large drops.</p></LiquidCard>
      </LiquidSplash>
      <LiquidSplash count={5} reach={50} drop={7} material="chromatic">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>A few fine ones</h3><p>Five small drops.</p></LiquidCard>
      </LiquidSplash>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidCard</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidSplash } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// It wraps anything, and the drops start where the press lands. Try the corners.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Anywhere</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 24</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-token-function)"> count</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">14</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">reach</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">110</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">drop</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">16</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 200</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> cursor</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'pointer'</span><span style="color:var(--code-foreground)"> }}>&#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Gold, and plenty&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>Fourteen large drops.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-token-function)"> count</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">5</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">reach</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">50</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">drop</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">7</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 200</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> cursor</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'pointer'</span><span style="color:var(--code-foreground)"> }}>&#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>A few fine ones&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>Five small drops.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidCard</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidSplash</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"splash-any.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidSplash",table:{props:[{name:"children",type:"ReactNode",required:!0,fallback:"",text:"What it holds."},{name:"count",type:"number",required:!1,fallback:"9",text:"Drops in one splash, 1..16."},{name:"reach",type:"number",required:!1,fallback:"72",text:"How far they fly, CSS px."},{name:"drop",type:"number",required:!1,fallback:"11",text:"Width of the largest drop, CSS px."},{name:"splashKey",type:"unknown",required:!1,fallback:"",text:"Change it to splash from the middle without a press, such as when something is saved."},{name:"press",type:"boolean",required:!1,fallback:"true",text:"false: a press does nothing, and only `splashKey` splashes."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"span"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>The drops are decoration and hidden from screen readers. They never take a press away from what they wrap.</li>
<li>With reduced motion there is no splash.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"without-a-press",text:"Without a press"},{id:"around-anything",text:"Around anything"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Splash

A press throws drops of metal out from under the finger. Wrap anything that is pressed.

\`\`\`tsx
import { LiquidButton, LiquidSplash } from 'liquid-metal-kit';

export default function Press() {
  return (
    <LiquidSplash>
      <LiquidButton size="lg">Press me</LiquidButton>
    </LiquidSplash>
  );
}
\`\`\`

## When to use it

- The one press that deserves an answer: add to cart, like, send.
- A moment that lands without a press, such as a task being ticked off. Use \`splashKey\`.

Not for:

- Every button on the page. Keep it for one or two.
- Something destructive. A splash reads as a small celebration.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidSplash, LiquidButton } from 'liquid-metal-kit';

<LiquidSplash><LiquidButton onClick={save}>Save</LiquidButton></LiquidSplash>
\`\`\`

## Motion

The drops leave the place the press landed as one piece and tear apart as they go. They slow in the air, sink a little, and shrink away within about a second. Press again while they are flying and more join them.

## Without a press

Change \`splashKey\` and it splashes from its middle. Here each box splashes when it becomes checked, and \`press={false}\` keeps the press itself quiet.

\`\`\`tsx
import { useState } from 'react';
import { LiquidCheckbox, LiquidSplash } from 'liquid-metal-kit';

const TASKS = ['Cast the mould', 'Pour the metal', 'Let it cool'];

// No press here: each box splashes from its middle when it becomes checked.
export default function Tasks() {
  const [done, setDone] = useState([true, false, false]);
  return (
    <div className="col" style={{ gap: 6 }}>
      {TASKS.map((task, i) => (
        <LiquidSplash key={task} press={false} splashKey={done[i]} count={done[i] ? 7 : 0} reach={46} drop={8} style={{ display: 'block' }}>
          <LiquidCheckbox checked={done[i]} onChange={(on) => setDone(done.map((d, k) => (k === i ? on : d)))}>{task}</LiquidCheckbox>
        </LiquidSplash>
      ))}
    </div>
  );
}
\`\`\`

## Around anything

It takes any element. \`count\`, \`reach\` and \`drop\` set how many drops, how far they fly and how large they are.

\`\`\`tsx
import { LiquidCard, LiquidSplash } from 'liquid-metal-kit';

// It wraps anything, and the drops start where the press lands. Try the corners.
export default function Anywhere() {
  return (
    <div className="row" style={{ gap: 24 }}>
      <LiquidSplash count={14} reach={110} drop={16} material="gold">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>Gold, and plenty</h3><p>Fourteen large drops.</p></LiquidCard>
      </LiquidSplash>
      <LiquidSplash count={5} reach={50} drop={7} material="chromatic">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>A few fine ones</h3><p>Five small drops.</p></LiquidCard>
      </LiquidSplash>
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` (required) | \`ReactNode\` |  | What it holds. |
| \`count\` | \`number\` | \`9\` | Drops in one splash, 1..16. |
| \`reach\` | \`number\` | \`72\` | How far they fly, CSS px. |
| \`drop\` | \`number\` | \`11\` | Width of the largest drop, CSS px. |
| \`splashKey\` | \`unknown\` |  | Change it to splash from the middle without a press, such as when something is saved. |
| \`press\` | \`boolean\` | \`true\` | false: a press does nothing, and only \`splashKey\` splashes. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidSplash\` also passes on every other attribute of a \`<span>\`.

## Accessibility

- The drops are decoration and hidden from screen readers. They never take a press away from what they wrap.
- With reduced motion there is no splash.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/droplets.tsx#L96"};export{o as default};
