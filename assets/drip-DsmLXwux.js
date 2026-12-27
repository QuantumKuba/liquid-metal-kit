const o={slug:"drip",title:"Drip",description:"Wet metal around anything. Drops swell along its lower edge, let go and fall.",component:"LiquidDrip",group:"Droplets",also:"droplets, dripping, melt, wet, leak",blocks:[{kind:"preview",name:"drip",raw:`import { LiquidDrip } from 'liquid-metal-kit';

export default function Furnace() {
  return (
    <LiquidDrip style={{ width: 'min(320px, 100%)', padding: 24, marginBottom: 56 }}>
      <h3>Fresh from the furnace</h3>
      <p>The rim is still wet. Drops gather along the lower edge and let go one by one.</p>
    </LiquidDrip>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDrip } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Furnace</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(320px, 100%)'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> padding</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 24</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> marginBottom</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 56</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Fresh from the furnace&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>The rim is still wet. Drops gather along the lower edge and let go one by one.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"drip.tsx"},{kind:"use",yes:["One thing on the page that should look freshly poured: a hero card, a price, a badge.","Under a button or a logo that is metal already, with <code>thickness={0}</code>."],no:["Every card in a list. One dripping thing is a detail; ten are a leak.","Above text people need to read. The drops fall over whatever is under the element."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidDrip, LiquidButton } from 'liquid-metal-kit';

<LiquidDrip style={{ padding: 24 }}>Fresh from the furnace</LiquidDrip>
<LiquidDrip thickness={0}><LiquidButton>Pour</LiquidButton></LiquidDrip>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDrip</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ padding</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 24</span><span style="color:var(--code-foreground)"> }}>Fresh from the furnace&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-token-function)"> thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">}>&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>Pour&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"drip.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>A drop starts as a swelling of the lower edge. It grows for about a second, hangs, then its neck gives way and it falls, drawn out by its own speed, and is gone after <code>fall</code> pixels. Drops form at uneven moments and in uneven sizes, so the edge never looks mechanical.</p>
<p>Leave room under it: the drops fall outside its box and take up no space of their own.</p>
<h2 id="under-something-that-is-metal-already">Under something that is metal already</h2><p>With <code>thickness={0}</code> it draws no rim. The drops come out from under whatever it holds. Set <code>rate</code> to 0 and the last ones fall, then it rests.</p>
`},{kind:"preview",name:"drip-button",raw:`import { useState } from 'react';
import { LiquidButton, LiquidDrip } from 'liquid-metal-kit';

// No rim of its own: the drops come out from under a button that is metal already.
export default function Pour() {
  const [pouring, setPouring] = useState(true);
  return (
    <LiquidDrip thickness={0} rate={pouring ? 1.6 : 0} drop={11} fall={72} radius={24} style={{ marginBottom: 64 }}>
      <LiquidButton size="lg" radius={24} onClick={() => setPouring(!pouring)}>{pouring ? 'Stop the pour' : 'Pour again'}</LiquidButton>
    </LiquidDrip>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDrip } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// No rim of its own: the drops come out from under a button that is metal already.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Pour</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">pouring</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setPouring</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-token-function)"> thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">rate</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{pouring </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-constant)"> 1.6</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">drop</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">11</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">fall</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">24</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ marginBottom</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 64</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">24</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setPouring</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">pouring)}>{pouring </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'Stop the pour'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Pour again'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"drip-button.tsx"},{kind:"html",html:`<h2 id="metals-and-weights">Metals and weights</h2><p><code>drop</code> is how wide a drop is, <code>rate</code> how many let go each second, and <code>thickness</code> the rim they hang from.</p>
`},{kind:"preview",name:"drip-metals",raw:`import { LiquidDrip, liquidMetal } from 'liquid-metal-kit';

const ROSE = liquidMetal({ accent: 'rose' });

// Each takes a metal of its own. A heavy rim drips slow and fat, a hairline quick and fine.
export default function Three() {
  return (
    <div className="row" style={{ gap: 28, alignItems: 'flex-start', marginBottom: 60 }}>
      <LiquidDrip material="gold" thickness={3} drop={13} rate={0.5} radius={36} style={{ width: 72, height: 72 }} />
      <LiquidDrip material="chromatic" rate={1.2} style={{ padding: '10px 18px' }}>Chromatic</LiquidDrip>
      <LiquidDrip material={ROSE} thickness={1} drop={6} rate={2} fall={40} radius={8} style={{ padding: '10px 18px' }}>Rose, a hairline</LiquidDrip>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDrip</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> liquidMetal } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> ROSE</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> liquidMetal</span><span style="color:var(--code-foreground)">({ accent</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'rose'</span><span style="color:var(--code-foreground)"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Each takes a metal of its own. A heavy rim drips slow and fat, a hairline quick and fine.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Three</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 28</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'flex-start'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> marginBottom</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 60</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-token-function)"> thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">3</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">drop</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">13</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">rate</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">0.5</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">36</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 72</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 72</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-token-function)"> rate</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">1.2</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ padding</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '10px 18px'</span><span style="color:var(--code-foreground)"> }}>Chromatic&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">ROSE</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">thickness</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">drop</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">6</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">rate</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">2</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">fall</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">40</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">8</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ padding</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '10px 18px'</span><span style="color:var(--code-foreground)"> }}>Rose, a hairline&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidDrip</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"drip-metals.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidDrip",table:{props:[{name:"children",type:"ReactNode",required:!1,fallback:"",text:"What it holds."},{name:"rate",type:"number",required:!1,fallback:"0.7",text:"Drops that let go each second, roughly. 0 lets none form."},{name:"fall",type:"number",required:!1,fallback:"72",text:"How far a drop falls before it is gone, CSS px."},{name:"drop",type:"number",required:!1,fallback:"12",text:"Width of a drop, CSS px."},{name:"thickness",type:"number",required:!1,fallback:"1.5",text:"Thickness of the rim the drops hang from. With 0 there is no rim, and the drops come out from under what it holds."},{name:"radius",type:"number",required:!1,fallback:"12",text:"Corner radius, CSS px."},{name:"active",type:"boolean",required:!1,fallback:"true",text:"false lets the last drops fall, then rests."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>The drops are decoration and hidden from screen readers.</li>
<li>With reduced motion no drops form, and the rim holds still.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"under-something-that-is-metal-already",text:"Under something that is metal already"},{id:"metals-and-weights",text:"Metals and weights"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Drip

Wet metal around anything. Drops swell along its lower edge, let go and fall.

\`\`\`tsx
import { LiquidDrip } from 'liquid-metal-kit';

export default function Furnace() {
  return (
    <LiquidDrip style={{ width: 'min(320px, 100%)', padding: 24, marginBottom: 56 }}>
      <h3>Fresh from the furnace</h3>
      <p>The rim is still wet. Drops gather along the lower edge and let go one by one.</p>
    </LiquidDrip>
  );
}
\`\`\`

## When to use it

- One thing on the page that should look freshly poured: a hero card, a price, a badge.
- Under a button or a logo that is metal already, with \`thickness={0}\`.

Not for:

- Every card in a list. One dripping thing is a detail; ten are a leak.
- Above text people need to read. The drops fall over whatever is under the element.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidDrip, LiquidButton } from 'liquid-metal-kit';

<LiquidDrip style={{ padding: 24 }}>Fresh from the furnace</LiquidDrip>
<LiquidDrip thickness={0}><LiquidButton>Pour</LiquidButton></LiquidDrip>
\`\`\`

## Motion

A drop starts as a swelling of the lower edge. It grows for about a second, hangs, then its neck gives way and it falls, drawn out by its own speed, and is gone after \`fall\` pixels. Drops form at uneven moments and in uneven sizes, so the edge never looks mechanical.

Leave room under it: the drops fall outside its box and take up no space of their own.

## Under something that is metal already

With \`thickness={0}\` it draws no rim. The drops come out from under whatever it holds. Set \`rate\` to 0 and the last ones fall, then it rests.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidDrip } from 'liquid-metal-kit';

// No rim of its own: the drops come out from under a button that is metal already.
export default function Pour() {
  const [pouring, setPouring] = useState(true);
  return (
    <LiquidDrip thickness={0} rate={pouring ? 1.6 : 0} drop={11} fall={72} radius={24} style={{ marginBottom: 64 }}>
      <LiquidButton size="lg" radius={24} onClick={() => setPouring(!pouring)}>{pouring ? 'Stop the pour' : 'Pour again'}</LiquidButton>
    </LiquidDrip>
  );
}
\`\`\`

## Metals and weights

\`drop\` is how wide a drop is, \`rate\` how many let go each second, and \`thickness\` the rim they hang from.

\`\`\`tsx
import { LiquidDrip, liquidMetal } from 'liquid-metal-kit';

const ROSE = liquidMetal({ accent: 'rose' });

// Each takes a metal of its own. A heavy rim drips slow and fat, a hairline quick and fine.
export default function Three() {
  return (
    <div className="row" style={{ gap: 28, alignItems: 'flex-start', marginBottom: 60 }}>
      <LiquidDrip material="gold" thickness={3} drop={13} rate={0.5} radius={36} style={{ width: 72, height: 72 }} />
      <LiquidDrip material="chromatic" rate={1.2} style={{ padding: '10px 18px' }}>Chromatic</LiquidDrip>
      <LiquidDrip material={ROSE} thickness={1} drop={6} rate={2} fall={40} radius={8} style={{ padding: '10px 18px' }}>Rose, a hairline</LiquidDrip>
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` | \`ReactNode\` |  | What it holds. |
| \`rate\` | \`number\` | \`0.7\` | Drops that let go each second, roughly. 0 lets none form. |
| \`fall\` | \`number\` | \`72\` | How far a drop falls before it is gone, CSS px. |
| \`drop\` | \`number\` | \`12\` | Width of a drop, CSS px. |
| \`thickness\` | \`number\` | \`1.5\` | Thickness of the rim the drops hang from. With 0 there is no rim, and the drops come out from under what it holds. |
| \`radius\` | \`number\` | \`12\` | Corner radius, CSS px. |
| \`active\` | \`boolean\` | \`true\` | false lets the last drops fall, then rests. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidDrip\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- The drops are decoration and hidden from screen readers.
- With reduced motion no drops form, and the rim holds still.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/droplets.tsx#L30"};export{o as default};
