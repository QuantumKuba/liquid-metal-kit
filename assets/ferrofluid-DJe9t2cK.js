const o={slug:"ferrofluid",title:"Ferrofluid",description:"A drop of metal that answers a magnet. It leans towards it and raises a crown of spikes at it.",component:"LiquidFerrofluid",group:"Magnets",also:"magnet, magnetic, spikes, ferro, pointer, hero",blocks:[{kind:"preview",name:"ferrofluid",raw:`import { LiquidFerrofluid } from 'liquid-metal-kit';

export default function Fluid() {
  return <LiquidFerrofluid style={{ width: '100%', height: 320 }} />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidFerrofluid } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Fluid</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidFerrofluid</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 320</span><span style="color:var(--code-foreground)"> }} />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"ferrofluid.tsx",tall:!0},{kind:"use",yes:["A showpiece: the top of a landing page, an empty state, a 404.","Showing a strength or a nearness as something you can see, with <code>magnet</code> and <code>strength</code>."],no:["Behind text. The spikes reach well outside the drop.","More than one or two on a screen."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidFerrofluid } from 'liquid-metal-kit';

<LiquidFerrofluid style={{ height: 280 }} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidFerrofluid } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidFerrofluid</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 280</span><span style="color:var(--code-foreground)"> }} /></span></span></code></pre>`,file:"ferrofluid.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The pointer is the magnet. As it comes near, the drop leans towards it and spikes grow out of the side that faces it, longest where they point straight at it. Bring the magnet right over the drop and it bristles all the way round. No two spikes answer alike, so the crown shivers as it turns.</p>
<p>While no pointer is over it, a magnet of its own wanders round the drop, so it is never still. <code>flowing={false}</code> lets it rest.</p>
<p>It needs a height.</p>
<h2 id="a-magnet-you-place">A magnet you place</h2><p>Give <code>magnet</code> as shares of the box, from its top left, and the pointer is ignored. Values outside 0..1 put the magnet outside the box.</p>
`},{kind:"preview",name:"ferrofluid-magnet",raw:`import { useState } from 'react';
import { LiquidFerrofluid, LiquidSlider } from 'liquid-metal-kit';

// A magnet placed by you: slide it in from the right, and choose how strong it is.
export default function Placed() {
  const [near, setNear] = useState(70), [strength, setStrength] = useState(100);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidFerrofluid material="graphite" spikes={11} strength={strength / 100} magnet={{ x: 1.02 - near * 0.0045, y: 0.5 }} style={{ width: '100%', height: 260 }} />
      <div className="row" style={{ width: 'min(520px, 100%)', gap: 24 }}>
        <LiquidSlider label="How near" value={near} onChange={setNear} style={{ flex: '1 1 200px' }} />
        <LiquidSlider label="Strength" value={strength} onChange={setStrength} style={{ flex: '1 1 200px' }} />
      </div>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidFerrofluid</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidSlider } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// A magnet placed by you: slide it in from the right, and choose how strong it is.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Placed</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">near</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setNear</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">70</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">strength</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setStrength</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">100</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidFerrofluid</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"graphite"</span><span style="color:var(--code-token-function)"> spikes</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">11</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">strength</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{strength </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-token-constant)"> 100</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">magnet</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ x</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 1.02</span><span style="color:var(--code-token-keyword)"> -</span><span style="color:var(--code-foreground)"> near </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 0.0045</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> y</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 0.5</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 260</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(520px, 100%)'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 24</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSlider</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"How near"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{near} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setNear} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1 1 200px'</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSlider</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Strength"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{strength} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setStrength} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1 1 200px'</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"ferrofluid-magnet.tsx"},{kind:"html",html:'<h2 id="kinds">Kinds</h2>'},{kind:"preview",name:"ferrofluid-metals",raw:`import { LiquidFerrofluid, liquidMetal } from 'liquid-metal-kit';

const VIOLET = liquidMetal({ accent: 'violet' });

// Few thick spikes or many fine ones, on a small drop or a large one.
export default function Kinds() {
  return (
    <div className="row" style={{ width: '100%', gap: 12 }}>
      <LiquidFerrofluid material="gold" spikes={5} size={0.3} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material="chromatic" spikes={11} size={0.42} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material={VIOLET} spikes={7} size={0.36} style={{ flex: '1 1 180px', height: 220 }} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidFerrofluid</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> liquidMetal } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> VIOLET</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> liquidMetal</span><span style="color:var(--code-foreground)">({ accent</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'violet'</span><span style="color:var(--code-foreground)"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Few thick spikes or many fine ones, on a small drop or a large one.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Kinds</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 12</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidFerrofluid</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-token-function)"> spikes</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">5</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">0.3</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1 1 180px'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 220</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidFerrofluid</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-token-function)"> spikes</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">11</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">0.42</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1 1 180px'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 220</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidFerrofluid</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">VIOLET</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">spikes</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">7</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">0.36</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '1 1 180px'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 220</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"ferrofluid-metals.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidFerrofluid",table:{props:[{name:"size",type:"number",required:!1,fallback:"0.36",text:"Width of the resting drop, as a share of the shorter side of its box, 0..1."},{name:"spikes",type:"number",required:!1,fallback:"9",text:"Spikes it can raise, 3..11."},{name:"magnet",type:"{ x: number; y: number }",required:!1,fallback:"",text:"Where the magnet is, as shares of the box from its top left. Left out, the pointer is the magnet, and while there is none one wanders round the drop."},{name:"strength",type:"number",required:!1,fallback:"1",text:"How strongly it answers the magnet, 0..1."},{name:"flowing",type:"boolean",required:!1,fallback:"true",text:"Whether the metal flows or rests."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is decoration and hidden from screen readers.</li>
<li>With reduced motion it is a still drop until a magnet comes, and then shows the spikes without the shiver.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"a-magnet-you-place",text:"A magnet you place"},{id:"kinds",text:"Kinds"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Ferrofluid

A drop of metal that answers a magnet. It leans towards it and raises a crown of spikes at it.

\`\`\`tsx
import { LiquidFerrofluid } from 'liquid-metal-kit';

export default function Fluid() {
  return <LiquidFerrofluid style={{ width: '100%', height: 320 }} />;
}
\`\`\`

## When to use it

- A showpiece: the top of a landing page, an empty state, a 404.
- Showing a strength or a nearness as something you can see, with \`magnet\` and \`strength\`.

Not for:

- Behind text. The spikes reach well outside the drop.
- More than one or two on a screen.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidFerrofluid } from 'liquid-metal-kit';

<LiquidFerrofluid style={{ height: 280 }} />
\`\`\`

## Motion

The pointer is the magnet. As it comes near, the drop leans towards it and spikes grow out of the side that faces it, longest where they point straight at it. Bring the magnet right over the drop and it bristles all the way round. No two spikes answer alike, so the crown shivers as it turns.

While no pointer is over it, a magnet of its own wanders round the drop, so it is never still. \`flowing={false}\` lets it rest.

It needs a height.

## A magnet you place

Give \`magnet\` as shares of the box, from its top left, and the pointer is ignored. Values outside 0..1 put the magnet outside the box.

\`\`\`tsx
import { useState } from 'react';
import { LiquidFerrofluid, LiquidSlider } from 'liquid-metal-kit';

// A magnet placed by you: slide it in from the right, and choose how strong it is.
export default function Placed() {
  const [near, setNear] = useState(70), [strength, setStrength] = useState(100);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidFerrofluid material="graphite" spikes={11} strength={strength / 100} magnet={{ x: 1.02 - near * 0.0045, y: 0.5 }} style={{ width: '100%', height: 260 }} />
      <div className="row" style={{ width: 'min(520px, 100%)', gap: 24 }}>
        <LiquidSlider label="How near" value={near} onChange={setNear} style={{ flex: '1 1 200px' }} />
        <LiquidSlider label="Strength" value={strength} onChange={setStrength} style={{ flex: '1 1 200px' }} />
      </div>
    </div>
  );
}
\`\`\`

## Kinds

\`\`\`tsx
import { LiquidFerrofluid, liquidMetal } from 'liquid-metal-kit';

const VIOLET = liquidMetal({ accent: 'violet' });

// Few thick spikes or many fine ones, on a small drop or a large one.
export default function Kinds() {
  return (
    <div className="row" style={{ width: '100%', gap: 12 }}>
      <LiquidFerrofluid material="gold" spikes={5} size={0.3} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material="chromatic" spikes={11} size={0.42} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material={VIOLET} spikes={7} size={0.36} style={{ flex: '1 1 180px', height: 220 }} />
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`size\` | \`number\` | \`0.36\` | Width of the resting drop, as a share of the shorter side of its box, 0..1. |
| \`spikes\` | \`number\` | \`9\` | Spikes it can raise, 3..11. |
| \`magnet\` | \`{ x: number; y: number }\` |  | Where the magnet is, as shares of the box from its top left. Left out, the pointer is the magnet, and while there is none one wanders round the drop. |
| \`strength\` | \`number\` | \`1\` | How strongly it answers the magnet, 0..1. |
| \`flowing\` | \`boolean\` | \`true\` | Whether the metal flows or rests. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidFerrofluid\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- It is decoration and hidden from screen readers.
- With reduced motion it is a still drop until a magnet comes, and then shows the spikes without the shiver.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/magnet.tsx#L113"};export{o as default};
