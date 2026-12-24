const e={slug:"wave",title:"Wave",description:"Two views in one place, and liquid metal that carries one into the other.",component:"LiquidWave",group:"Motion",also:"transition, reveal, sweep, animation",blocks:[{kind:"preview",name:"wave",raw:`import { useState } from 'react';
import { LIQUID_WAVES, LiquidButton, LiquidTabs, LiquidWave, type LiquidWaveName } from 'liquid-metal-kit';

const WAVES = (Object.keys(LIQUID_WAVES) as LiquidWaveName[]).map((value) => ({ value, label: value }));

export default function Views() {
  const [wave, setWave] = useState<LiquidWaveName>('sweep');
  const [open, setOpen] = useState(false);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave={wave} open={open} style={{ width: '100%', height: 320, borderRadius: 16 }}
        next={(
          <div className="view dusk">
            <h3>Order placed</h3>
            <p>It leaves the workshop tomorrow.</p>
            <LiquidButton onClick={() => setOpen(false)}>Go back</LiquidButton>
          </div>
        )}>
        <div className="view">
          <h3>One silver ring</h3>
          <p>Cast by hand in Kraków.</p>
          <LiquidButton onClick={() => setOpen(true)}>Place order</LiquidButton>
        </div>
      </LiquidWave>
      <LiquidTabs label="Wave" options={WAVES} value={wave} onChange={(w) => { setWave(w); setOpen(!open); }} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LIQUID_WAVES</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTabs</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidWave</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-keyword)"> type</span><span style="color:var(--code-foreground)"> LiquidWaveName } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> WAVES</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> (</span><span style="color:var(--code-token-constant)">Object</span><span style="color:var(--code-token-function)">.keys</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">LIQUID_WAVES</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-function)"> LiquidWaveName</span><span style="color:var(--code-foreground)">[])</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">((value) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> ({ value</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> value }));</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Views</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">wave</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setWave</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-function)">LiquidWaveName</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'sweep'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">open</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setOpen</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-token-function)"> wave</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{wave} </span><span style="color:var(--code-token-function)">open</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{open} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 320</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> borderRadius</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)"> }}</span></span>
<span class="line"><span style="color:var(--code-token-function)">        next</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(</span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"view dusk"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Order placed&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>It leaves the workshop tomorrow.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">)}>Go back&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        )}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"view"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>One silver ring&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>Cast by hand in Kraków.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">)}>Place order&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Wave"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">WAVES</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{wave} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(w) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-function)">setWave</span><span style="color:var(--code-foreground)">(w); </span><span style="color:var(--code-token-function)">setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">open); }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"wave.tsx",tall:!0},{kind:"use",yes:["A card that turns into its answer, such as an order that becomes a receipt.","Steps of a flow that stay in the same frame."],no:['Changing the whole page. Use a <a href="/liquid-metal-kit/docs/page-turn/">Page turn</a>.',"Views people switch between all day. Even a good wave gets long."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidWave } from 'liquid-metal-kit';

<LiquidWave wave="tide" open={open} style={{ height: 420, borderRadius: 20 }}
  next={<Answer onBack={() => setOpen(false)} />}>
  <Question onAsk={() => setOpen(true)} />
</LiquidWave>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidWave } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-token-function)"> wave</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"tide"</span><span style="color:var(--code-token-function)"> open</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{open} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 420</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> borderRadius</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 20</span><span style="color:var(--code-foreground)"> }}</span></span>
<span class="line"><span style="color:var(--code-token-function)">  next</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{&#x3C;</span><span style="color:var(--code-token-constant)">Answer</span><span style="color:var(--code-token-function)"> onBack</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">)} />}></span></span>
<span class="line"><span style="color:var(--code-foreground)">  &#x3C;</span><span style="color:var(--code-token-constant)">Question</span><span style="color:var(--code-token-function)"> onAsk</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setOpen</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">)} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"wave.tsx"},{kind:"html",html:`<h2 id="the-six-waves">The six waves</h2><div class="table"><table><thead><tr><th>Wave</th><th>What it does</th></tr></thead><tbody><tr><td><code>tide</code></td><td>A heavy swell rises from below, throws drops ahead and drains away.</td></tr><tr><td><code>pour</code></td><td>Metal runs over the edge. Fingers stretch, and beads pinch off and fall.</td></tr><tr><td><code>sweep</code></td><td>A smooth blade glides across and leaves ribbons that snap into beads.</td></tr><tr><td><code>crown</code></td><td>A drop lands where you press and bursts into a crown.</td></tr><tr><td><code>drops</code></td><td>Beads gather, join, and open like lenses onto the next view.</td></tr><tr><td><code>flood</code></td><td>A rope of metal runs out from where you press.</td></tr></tbody></table></div><p><code>from</code> changes where it starts: a side, <code>press</code>, or a point.</p>
<h2 id="motion">Motion</h2><p>The view leans in first. Then the metal crosses it, bending and blurring what it passes, and leaves some of itself on the edges for a moment. Change <code>open</code> on the way and the wave turns round where it is.</p>
<h2 id="over-one-view">Over one view</h2><p>Leave out <code>next</code> and the wave passes over the view and changes nothing. A ref gives you <code>pulse()</code> to send one.</p>
`},{kind:"preview",name:"wave-pulse",raw:`import { useRef } from 'react';
import { LiquidButton, LiquidWave, type LiquidWaveHandle } from 'liquid-metal-kit';

export default function Follow() {
  const wave = useRef<LiquidWaveHandle>(null);
  return (
    <LiquidWave ref={wave} wave="crown" from="press" style={{ width: 'min(420px, 100%)', height: 220, borderRadius: 16 }}>
      <div className="view">
        <h3>Weekly letter</h3>
        <p>One idea about materials, every Friday.</p>
        <LiquidButton onClick={() => wave.current?.pulse()}>Follow</LiquidButton>
      </div>
    </LiquidWave>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useRef } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidWave</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-keyword)"> type</span><span style="color:var(--code-foreground)"> LiquidWaveHandle } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Follow</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-token-constant)"> wave</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> useRef</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-function)">LiquidWaveHandle</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-constant)">null</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-token-function)"> ref</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{wave} </span><span style="color:var(--code-token-function)">wave</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"crown"</span><span style="color:var(--code-token-function)"> from</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"press"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(420px, 100%)'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 220</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> borderRadius</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"view"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Weekly letter&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>One idea about materials, every Friday.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-constant)"> wave</span><span style="color:var(--code-token-function)">.</span><span style="color:var(--code-token-constant)">current</span><span style="color:var(--code-token-function)">?.pulse</span><span style="color:var(--code-foreground)">()}>Follow&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"wave-pulse.tsx"},{kind:"html",html:`<h2 id="by-hand">By hand</h2><p><code>scrub</code> holds the wave at a point from 0 to 1, so a drag or a scroll can drive it.</p>
`},{kind:"preview",name:"wave-scrub",raw:`import { useState } from 'react';
import { LiquidSlider, LiquidWave } from 'liquid-metal-kit';

export default function Scrubbed() {
  const [at, setAt] = useState(45);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave="tide" scrub={at / 100} style={{ width: '100%', height: 260, borderRadius: 16 }}
        next={<div className="view dusk"><h3>High tide</h3></div>}>
        <div className="view"><h3>Low tide</h3></div>
      </LiquidWave>
      <LiquidSlider label="Tide" value={at} onChange={setAt} style={{ width: 260 }} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidSlider</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidWave } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Scrubbed</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">at</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setAt</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">45</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-token-function)"> wave</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"tide"</span><span style="color:var(--code-token-function)"> scrub</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{at </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-token-constant)"> 100</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> '100%'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> height</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 260</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> borderRadius</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)"> }}</span></span>
<span class="line"><span style="color:var(--code-token-function)">        next</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{&#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"view dusk"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>High tide&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">>}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"view"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>Low tide&#x3C;/</span><span style="color:var(--code-token-string-expression)">h3</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidWave</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSlider</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Tide"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{at} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setAt} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 260</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"wave-scrub.tsx",tall:!0},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidWave",table:{props:[{name:"children",type:"ReactNode",required:!0,fallback:"",text:"The first view."},{name:"next",type:"ReactNode",required:!1,fallback:"",text:"The view the wave leaves behind. Leave it out and the wave just passes over `children` each time `open` changes."},{name:"open",type:"boolean",required:!1,fallback:"false",text:"Which view shows. Change it at any time: a running wave turns round where it is."},{name:"wave",type:"'tide' | 'pour' | 'sweep' | 'crown' | 'drops' | 'flood' | WaveKind",required:!1,fallback:"'tide'",text:"How the metal moves: one of the six, or a kind of your own."},{name:"from",type:"WaveFrom",required:!1,fallback:"",text:"Where it starts: an edge, a point in the view, or `press`, the last press inside it. Each wave has its own usual start."},{name:"duration",type:"number",required:!1,fallback:"",text:"ms for the whole run."},{name:"metal",type:"number",required:!1,fallback:"",text:"Multiplies the metal's thickness. 0 only bends and blurs."},{name:"rim",type:"number",required:!1,fallback:"",text:"Multiplies the metal the wave leaves on the edges for a while."},{name:"scrub",type:"number",required:!1,fallback:"",text:"Hold the wave at 0..1 instead of playing it, for a drag or a scroll."},{name:"onFinish",type:"(open: boolean) => void",required:!1,fallback:"",text:"Called when the wave has left the view."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<p>Give both views a background of their own, and the whole thing a height.</p>
<h2 id="accessibility">Accessibility</h2><ul>
<li>The hidden view is out of reach for the keyboard and for screen readers.</li>
<li>If focus was inside the view that left, it moves into the new one.</li>
<li>With reduced motion the views fade instead.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"the-six-waves",text:"The six waves"},{id:"motion",text:"Motion"},{id:"over-one-view",text:"Over one view"},{id:"by-hand",text:"By hand"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Wave

Two views in one place, and liquid metal that carries one into the other.

\`\`\`tsx
import { useState } from 'react';
import { LIQUID_WAVES, LiquidButton, LiquidTabs, LiquidWave, type LiquidWaveName } from 'liquid-metal-kit';

const WAVES = (Object.keys(LIQUID_WAVES) as LiquidWaveName[]).map((value) => ({ value, label: value }));

export default function Views() {
  const [wave, setWave] = useState<LiquidWaveName>('sweep');
  const [open, setOpen] = useState(false);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave={wave} open={open} style={{ width: '100%', height: 320, borderRadius: 16 }}
        next={(
          <div className="view dusk">
            <h3>Order placed</h3>
            <p>It leaves the workshop tomorrow.</p>
            <LiquidButton onClick={() => setOpen(false)}>Go back</LiquidButton>
          </div>
        )}>
        <div className="view">
          <h3>One silver ring</h3>
          <p>Cast by hand in Kraków.</p>
          <LiquidButton onClick={() => setOpen(true)}>Place order</LiquidButton>
        </div>
      </LiquidWave>
      <LiquidTabs label="Wave" options={WAVES} value={wave} onChange={(w) => { setWave(w); setOpen(!open); }} />
    </div>
  );
}
\`\`\`

## When to use it

- A card that turns into its answer, such as an order that becomes a receipt.
- Steps of a flow that stay in the same frame.

Not for:

- Changing the whole page. Use a [Page turn](https://quantumkuba.github.io/liquid-metal-kit/docs/page-turn.md).
- Views people switch between all day. Even a good wave gets long.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidWave } from 'liquid-metal-kit';

<LiquidWave wave="tide" open={open} style={{ height: 420, borderRadius: 20 }}
  next={<Answer onBack={() => setOpen(false)} />}>
  <Question onAsk={() => setOpen(true)} />
</LiquidWave>
\`\`\`

## The six waves

| Wave | What it does |
| --- | --- |
| \`tide\` | A heavy swell rises from below, throws drops ahead and drains away. |
| \`pour\` | Metal runs over the edge. Fingers stretch, and beads pinch off and fall. |
| \`sweep\` | A smooth blade glides across and leaves ribbons that snap into beads. |
| \`crown\` | A drop lands where you press and bursts into a crown. |
| \`drops\` | Beads gather, join, and open like lenses onto the next view. |
| \`flood\` | A rope of metal runs out from where you press. |

\`from\` changes where it starts: a side, \`press\`, or a point.

## Motion

The view leans in first. Then the metal crosses it, bending and blurring what it passes, and leaves some of itself on the edges for a moment. Change \`open\` on the way and the wave turns round where it is.

## Over one view

Leave out \`next\` and the wave passes over the view and changes nothing. A ref gives you \`pulse()\` to send one.

\`\`\`tsx
import { useRef } from 'react';
import { LiquidButton, LiquidWave, type LiquidWaveHandle } from 'liquid-metal-kit';

export default function Follow() {
  const wave = useRef<LiquidWaveHandle>(null);
  return (
    <LiquidWave ref={wave} wave="crown" from="press" style={{ width: 'min(420px, 100%)', height: 220, borderRadius: 16 }}>
      <div className="view">
        <h3>Weekly letter</h3>
        <p>One idea about materials, every Friday.</p>
        <LiquidButton onClick={() => wave.current?.pulse()}>Follow</LiquidButton>
      </div>
    </LiquidWave>
  );
}
\`\`\`

## By hand

\`scrub\` holds the wave at a point from 0 to 1, so a drag or a scroll can drive it.

\`\`\`tsx
import { useState } from 'react';
import { LiquidSlider, LiquidWave } from 'liquid-metal-kit';

export default function Scrubbed() {
  const [at, setAt] = useState(45);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave="tide" scrub={at / 100} style={{ width: '100%', height: 260, borderRadius: 16 }}
        next={<div className="view dusk"><h3>High tide</h3></div>}>
        <div className="view"><h3>Low tide</h3></div>
      </LiquidWave>
      <LiquidSlider label="Tide" value={at} onChange={setAt} style={{ width: 260 }} />
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` (required) | \`ReactNode\` |  | The first view. |
| \`next\` | \`ReactNode\` |  | The view the wave leaves behind. Leave it out and the wave just passes over \`children\` each time \`open\` changes. |
| \`open\` | \`boolean\` | \`false\` | Which view shows. Change it at any time: a running wave turns round where it is. |
| \`wave\` | \`'tide' \\| 'pour' \\| 'sweep' \\| 'crown' \\| 'drops' \\| 'flood' \\| WaveKind\` | \`'tide'\` | How the metal moves: one of the six, or a kind of your own. |
| \`from\` | \`WaveFrom\` |  | Where it starts: an edge, a point in the view, or \`press\`, the last press inside it. Each wave has its own usual start. |
| \`duration\` | \`number\` |  | ms for the whole run. |
| \`metal\` | \`number\` |  | Multiplies the metal's thickness. 0 only bends and blurs. |
| \`rim\` | \`number\` |  | Multiplies the metal the wave leaves on the edges for a while. |
| \`scrub\` | \`number\` |  | Hold the wave at 0..1 instead of playing it, for a drag or a scroll. |
| \`onFinish\` | \`(open: boolean) => void\` |  | Called when the wave has left the view. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidWave\` also passes on every other attribute of a \`<div>\`.

Give both views a background of their own, and the whole thing a height.

## Accessibility

- The hidden view is out of reach for the keyboard and for screen readers.
- If focus was inside the view that left, it moves into the new one.
- With reduced motion the views fade instead.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/LiquidWave.tsx#L45"};export{e as default};
