const o={slug:"digits",title:"Digits",description:"A number in one piece of metal, with smooth round numerals. When it changes, its metal becomes the new number, in one of six ways.",component:"LiquidDigits",group:"Status",also:"percent, percentage, number, morph, transition, numerals, counter, loader, clock, chrome type",blocks:[{kind:"preview",name:"digits",raw:`import { useEffect, useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

export default function Percent() {
  const [done, setDone] = useState(0.42), [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setDone((d) => { if (d >= 1) setRunning(false); return Math.min(1, d + 0.04 + Math.random() * 0.07); }), 800);
    return () => clearInterval(t);
  }, [running]);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} size={104} />
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0 : Math.min(1, done + 0.17))}>{done >= 1 ? 'Empty it' : 'Add 17%'}</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => { if (done >= 1) setDone(0); setRunning(!running); }}>{running ? 'Pause' : done >= 1 ? 'Start again' : 'Run to the end'}</LiquidButton>
      </div>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDigits } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Percent</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setDone</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">0.42</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">running</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setRunning</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    if</span><span style="color:var(--code-foreground)"> (</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">running) </span><span style="color:var(--code-token-keyword)">return</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setInterval</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">((d) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-keyword)">if</span><span style="color:var(--code-foreground)"> (d </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-function)">setRunning</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">); </span><span style="color:var(--code-token-keyword)">return</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.min</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> d </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 0.04</span><span style="color:var(--code-token-keyword)"> +</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.random</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 0.07</span><span style="color:var(--code-foreground)">); })</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 800</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearInterval</span><span style="color:var(--code-foreground)">(t);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [running]);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 28</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'percent'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">104</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">(done </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.min</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> done </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 0.17</span><span style="color:var(--code-foreground)">))}>{done </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-string-expression)"> 'Empty it'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Add 17%'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-keyword)">if</span><span style="color:var(--code-foreground)"> (done </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-function)">setDone</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">); </span><span style="color:var(--code-token-function)">setRunning</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">!</span><span style="color:var(--code-foreground)">running); }}>{running </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'Pause'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-foreground)"> done </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-string-expression)"> 'Start again'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Run to the end'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits.tsx"},{kind:"use",yes:["A percentage that is the loader: one large number and nothing else.","A figure that is the point of the page, such as a price, a score, a total or a clock."],no:['Numbers in running text or tables. Use a <a href="/liquid-metal-kit/docs/counter/">Counter</a>.',"Words. It is made for numerals and the signs that go with them."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidDigits } from 'liquid-metal-kit';

<LiquidDigits value={done / total} format={{ style: 'percent' }} places={4} size={64} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDigits } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-foreground)"> total} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'percent'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">places</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">4</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">64</span><span style="color:var(--code-foreground)">} /></span></span></code></pre>`,file:"digits.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>A number is one piece of metal: round numerals, each bent from a single tube.</p>
<p>When the value changes, the new number is poured in from the top, unless you pick <a href="#ways-to-change">another way</a>. A front runs down through the piece: above it the metal already has its new shape, below it still the old one, and at the front itself the two run together in a swell. Numerals that stay the same only bulge for a moment as the front passes through them.</p>
<p>Each numeral is shaped once and kept. A change only sets shapes it already has side by side, so nothing is measured or read back while the page is running.</p>
<h2 id="ways-to-change">Ways to change</h2><p><code>change</code> picks how one number becomes the next. Only the numerals that differ move, except in a melt, which takes the whole number along.</p>
<ul>
<li><code>pour</code>: the new number runs down through the old one.</li>
<li><code>bead</code>: each numeral draws itself together into a drop, and the next one runs out of it.</li>
<li><code>whirl</code>: each numeral is stirred into a whirlpool and unwinds as the next.</li>
<li><code>melt</code>: the number sinks into a pool and the new one rises from it.</li>
<li><code>burst</code>: the metal flies apart in drops, which gather as the new number.</li>
<li><code>spikes</code>: each numeral draws into a ball that bristles like ferrofluid, then settles.</li>
</ul>
`},{kind:"preview",name:"digits-changes",raw:`import { useEffect, useState } from 'react';
import { LiquidDigits, LiquidTabs, type LiquidDigitsChange } from 'liquid-metal-kit';

const WAYS = [
  { value: 'pour', label: 'Pour' }, { value: 'bead', label: 'Bead' }, { value: 'whirl', label: 'Whirl' },
  { value: 'melt', label: 'Melt' }, { value: 'burst', label: 'Burst' }, { value: 'spikes', label: 'Spikes' },
] as const satisfies ReadonlyArray<{ value: LiquidDigitsChange; label: string }>;

// One number, six ways to become the next.
export default function Changes() {
  const [way, setWay] = useState<LiquidDigitsChange>('burst'), [n, setN] = useState(2048);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v * 7 + 1361) % 9000 + 1000), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 56 }}>
      <LiquidDigits value={n} format={{ useGrouping: false }} change={way} size={112} />
      <LiquidTabs label="How the number changes" value={way} onChange={setWay} options={WAYS} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDigits</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTabs</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-keyword)"> type</span><span style="color:var(--code-foreground)"> LiquidDigitsChange } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> WAYS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'pour'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Pour'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'bead'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Bead'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'whirl'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Whirl'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'melt'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Melt'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'burst'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Burst'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'spikes'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Spikes'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-function)"> const</span><span style="color:var(--code-token-keyword)"> satisfies</span><span style="color:var(--code-token-function)"> ReadonlyArray</span><span style="color:var(--code-foreground)">&#x3C;{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> LiquidDigitsChange</span><span style="color:var(--code-foreground)">; label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> string</span><span style="color:var(--code-foreground)"> }>;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// One number, six ways to become the next.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Changes</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">way</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setWay</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-function)">LiquidDigitsChange</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'burst'</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">n</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setN</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">2048</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setInterval</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setN</span><span style="color:var(--code-foreground)">((v) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (v </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 7</span><span style="color:var(--code-token-keyword)"> +</span><span style="color:var(--code-token-constant)"> 1361</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">%</span><span style="color:var(--code-token-constant)"> 9000</span><span style="color:var(--code-token-keyword)"> +</span><span style="color:var(--code-token-constant)"> 1000</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 2400</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearInterval</span><span style="color:var(--code-foreground)">(t);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> []);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 56</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{n} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ useGrouping</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> false</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">change</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{way} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">112</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"How the number changes"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{way} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setWay} </span><span style="color:var(--code-token-function)">options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">WAYS</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits-changes.tsx"},{kind:"html",html:`<p>The first three are quiet enough for a loader. Keep the other three for a number that is an event: a final score, a total, a record. A change that is still running when the next value comes is finished first, only faster.</p>
<h2 id="keeping-its-width">Keeping its width</h2><p>All numerals are equally wide, so a number stays where it is while it counts. With <code>places</code> it also takes at least that many places, and a loader holds its width from 0% to 100%. Without it, the box glides to its new width when the number gains or loses one, and whatever stands beside it moves along.</p>
<p>Where there is no room for the whole number at its <code>size</code>, such as on a phone, it is drawn smaller and never cut off.</p>
`},{kind:"preview",name:"digits-loader",raw:`import { useEffect, useState } from 'react';
import { LiquidBar, LiquidDigits } from 'liquid-metal-kit';

// The number and a bar together, counting by themselves. \`places\` holds the width from 0% to 100%, and the number ends where the bar does.
export default function Loading() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDone((d) => (d >= 1 ? 0 : Math.min(1, d + 0.01 + Math.random() * 0.08))), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ width: 'min(300px, 100%)', gap: 16 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={48} style={{ alignSelf: 'flex-end' }} />
      <LiquidBar label="Loading" value={done} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidBar</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDigits } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The number and a bar together, counting by themselves. \`places\` holds the width from 0% to 100%, and the number ends where the bar does.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Loading</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setDone</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setInterval</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">((d) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (d </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.min</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> d </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 0.01</span><span style="color:var(--code-token-keyword)"> +</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.random</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 0.08</span><span style="color:var(--code-foreground)">)))</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 800</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearInterval</span><span style="color:var(--code-foreground)">(t);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> []);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(300px, 100%)'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'percent'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">places</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">4</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">48</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignSelf</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'flex-end'</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidBar</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Loading"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits-loader.tsx"},{kind:"html",html:`<h2 id="the-numerals">The numerals</h2><p>The kit draws its own round numerals. With <code>font</code> it takes them from any font the page has loaded, in any weight.</p>
`},{kind:"preview",name:"digits-shapes",raw:`import { LiquidDigits } from 'liquid-metal-kit';

const all = { useGrouping: false };

// The kit's own round numerals, and the same number set in a font of yours.
export default function Shapes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 30 }}>
      <LiquidDigits value={1234567890} format={all} size={64} />
      <LiquidDigits value={1234567890} format={all} size={64} font="900 ui-rounded, system-ui" material="gold" />
      <LiquidDigits value={1234567890} format={all} size={64} font="200 Helvetica Neue, Arial, sans-serif" material="chromatic" />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDigits } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> all</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> { useGrouping</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> false</span><span style="color:var(--code-foreground)"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The kit's own round numerals, and the same number set in a font of yours.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Shapes</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 30</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">1234567890</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{all} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">64</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">1234567890</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{all} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">64</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">font</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"900 ui-rounded, system-ui"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">1234567890</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{all} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">64</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">font</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"200 Helvetica Neue, Arial, sans-serif"</span><span style="color:var(--code-token-function)"> material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits-shapes.tsx"},{kind:"html",html:`<h2 id="any-number">Any number</h2><p><code>format</code> takes the options of <code>Intl.NumberFormat</code>: money, separators, a fixed number of places.</p>
`},{kind:"preview",name:"digits-kinds",raw:`import { useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

// Any number \`Intl.NumberFormat\` can write. A price, a count with its separator, and two places that always show.
export default function Kinds() {
  const [n, setN] = useState(1);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 26 }}>
      <div className="row" style={{ gap: 48, alignItems: 'flex-end' }}>
        <LiquidDigits value={48 * n} format={{ style: 'currency', currency: 'USD' }} size={52} material="gold" />
        <LiquidDigits value={1280 * n * n} size={52} material="chromatic" />
        <LiquidDigits value={(n * 7) % 60} format={{ minimumIntegerDigits: 2 }} size={52} material="graphite" />
      </div>
      <div className="row">
        <LiquidButton size="sm" variant="outline" disabled={n <= 1} onClick={() => setN(n - 1)}>One fewer</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setN(n + 1)}>One more</LiquidButton>
      </div>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDigits } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Any number \`Intl.NumberFormat\` can write. A price, a count with its separator, and two places that always show.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Kinds</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">n</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setN</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 26</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 48</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'flex-end'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">48</span><span style="color:var(--code-token-keyword)"> *</span><span style="color:var(--code-foreground)"> n} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'currency'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> currency</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'USD'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">52</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">1280</span><span style="color:var(--code-token-keyword)"> *</span><span style="color:var(--code-foreground)"> n </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-foreground)"> n} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">52</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"chromatic"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{(n </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 7</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">%</span><span style="color:var(--code-token-constant)"> 60</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ minimumIntegerDigits</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 2</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">52</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"graphite"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> disabled</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{n </span><span style="color:var(--code-token-keyword)">&#x3C;=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setN</span><span style="color:var(--code-foreground)">(n </span><span style="color:var(--code-token-keyword)">-</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-foreground)">)}>One fewer&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"sm"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setN</span><span style="color:var(--code-foreground)">(n </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-foreground)">)}>One more&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits-kinds.tsx"},{kind:"html",html:`<h2 id="in-an-effect">In an effect</h2><p><code>material</code> takes a metal, a mix of your own, or one of the effects.</p>
`},{kind:"preview",name:"digits-effects",raw:`import { useEffect, useState } from 'react';
import { gemSmoke, heatmap, LiquidDigits, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

// The same count in the three effects.
export default function Worn() {
  const [n, setN] = useState(27);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= 99 ? 10 : v + 9)), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="row" style={{ gap: 44 }}>
      <LiquidDigits value={n} size={84} material={smoke} />
      <LiquidDigits value={n} size={84} material={heat} />
      <LiquidDigits value={n} size={84} material={oil} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { gemSmoke</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> heatmap</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDigits</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> molten } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> smoke</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> gemSmoke</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'opal'</span><span style="color:var(--code-foreground)"> })</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> heat</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> heatmap</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'infra'</span><span style="color:var(--code-foreground)"> })</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> oil</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> molten</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'oil'</span><span style="color:var(--code-foreground)"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The same count in the three effects.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Worn</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">n</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setN</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">27</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setInterval</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setN</span><span style="color:var(--code-foreground)">((v) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (v </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 99</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> 10</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-foreground)"> v </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 9</span><span style="color:var(--code-foreground)">))</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1800</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearInterval</span><span style="color:var(--code-foreground)">(t);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> []);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 44</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{n} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">84</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{smoke} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{n} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">84</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{heat} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{n} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">84</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{oil} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits-effects.tsx"},{kind:"html",html:`<h2 id="a-clock">A clock</h2><p>Several can stand side by side.</p>
`},{kind:"preview",name:"digits-clock",raw:`import { useEffect, useState } from 'react';
import { LiquidDigits } from 'liquid-metal-kit';

// A clock: three numbers side by side. Each second a front runs down through the seconds.
export default function Clock() {
  // No time until it is on the page: the page is built ahead, at another second.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const two = { minimumIntegerDigits: 2 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }} role="timer" aria-label="The time">
      <LiquidDigits value={now?.getHours() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getMinutes() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getSeconds() ?? 0} format={two} size={72} material="gold" />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDigits } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// A clock: three numbers side by side. Each second a front runs down through the seconds.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Clock</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-comment)">  // No time until it is on the page: the page is built ahead, at another second.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">now</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setNow</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-function)">Date</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-constant)"> null</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-constant)">null</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-function)">    setNow</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">new</span><span style="color:var(--code-token-function)"> Date</span><span style="color:var(--code-foreground)">());</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setInterval</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setNow</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">new</span><span style="color:var(--code-token-function)"> Date</span><span style="color:var(--code-foreground)">())</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1000</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearInterval</span><span style="color:var(--code-foreground)">(t);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> []);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-token-constant)"> two</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> { minimumIntegerDigits</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 2</span><span style="color:var(--code-foreground)"> };</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ display</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'flex'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 14</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">role</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"timer"</span><span style="color:var(--code-token-function)"> aria-label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"The time"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">now</span><span style="color:var(--code-token-function)">?.getHours</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">??</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{two} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'none'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 44</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> lineHeight</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> color</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'var(--soft)'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-foreground)">>:&#x3C;/</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">now</span><span style="color:var(--code-token-function)">?.getMinutes</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">??</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{two} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ flex</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'none'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 44</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> lineHeight</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> color</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'var(--soft)'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-foreground)">>:&#x3C;/</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">now</span><span style="color:var(--code-token-function)">?.getSeconds</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">??</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{two} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits-clock.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidDigits",table:{props:[{name:"value",type:"number",required:!0,fallback:"",text:"The current value."},{name:"format",type:"Intl.NumberFormatOptions",required:!1,fallback:"",text:"How the number is written, as options of `Intl.NumberFormat`."},{name:"locales",type:"Intl.LocalesArgument",required:!1,fallback:"'en-US'",text:"Language the number is written in."},{name:"size",type:"number",required:!1,fallback:"72",text:"Height of the numerals, CSS px. Where there is no room for the whole number it is drawn smaller."},{name:"places",type:"number",required:!1,fallback:"0",text:"Fewest places it takes up. A loader with 4 keeps its width from 0% to 100%."},{name:"change",type:"'pour' | 'bead' | 'whirl' | 'melt' | 'burst' | 'spikes'",required:!1,fallback:"'pour'",text:"How one number becomes the next."},{name:"font",type:"string",required:!1,fallback:"",text:"Numerals from a font of yours, as in CSS and without a size, such as `900 ui-rounded`. Left out, it draws its own round ones."},{name:"flowing",type:"boolean",required:!1,fallback:"true",text:"Whether the metal flows or rests."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"span"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>Screen readers get the number as text. The metal is hidden from them.</li>
<li>With reduced motion the new number is there at once.</li>
<li>Without WebGL2 the number is set in still metal.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"ways-to-change",text:"Ways to change"},{id:"keeping-its-width",text:"Keeping its width"},{id:"the-numerals",text:"The numerals"},{id:"any-number",text:"Any number"},{id:"in-an-effect",text:"In an effect"},{id:"a-clock",text:"A clock"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Digits

A number in one piece of metal, with smooth round numerals. When it changes, its metal becomes the new number, in one of six ways.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

export default function Percent() {
  const [done, setDone] = useState(0.42), [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setDone((d) => { if (d >= 1) setRunning(false); return Math.min(1, d + 0.04 + Math.random() * 0.07); }), 800);
    return () => clearInterval(t);
  }, [running]);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} size={104} />
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0 : Math.min(1, done + 0.17))}>{done >= 1 ? 'Empty it' : 'Add 17%'}</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => { if (done >= 1) setDone(0); setRunning(!running); }}>{running ? 'Pause' : done >= 1 ? 'Start again' : 'Run to the end'}</LiquidButton>
      </div>
    </div>
  );
}
\`\`\`

## When to use it

- A percentage that is the loader: one large number and nothing else.
- A figure that is the point of the page, such as a price, a score, a total or a clock.

Not for:

- Numbers in running text or tables. Use a [Counter](https://quantumkuba.github.io/liquid-metal-kit/docs/counter.md).
- Words. It is made for numerals and the signs that go with them.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidDigits } from 'liquid-metal-kit';

<LiquidDigits value={done / total} format={{ style: 'percent' }} places={4} size={64} />
\`\`\`

## Motion

A number is one piece of metal: round numerals, each bent from a single tube.

When the value changes, the new number is poured in from the top, unless you pick [another way](#ways-to-change). A front runs down through the piece: above it the metal already has its new shape, below it still the old one, and at the front itself the two run together in a swell. Numerals that stay the same only bulge for a moment as the front passes through them.

Each numeral is shaped once and kept. A change only sets shapes it already has side by side, so nothing is measured or read back while the page is running.

## Ways to change

\`change\` picks how one number becomes the next. Only the numerals that differ move, except in a melt, which takes the whole number along.

- \`pour\`: the new number runs down through the old one.
- \`bead\`: each numeral draws itself together into a drop, and the next one runs out of it.
- \`whirl\`: each numeral is stirred into a whirlpool and unwinds as the next.
- \`melt\`: the number sinks into a pool and the new one rises from it.
- \`burst\`: the metal flies apart in drops, which gather as the new number.
- \`spikes\`: each numeral draws into a ball that bristles like ferrofluid, then settles.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidDigits, LiquidTabs, type LiquidDigitsChange } from 'liquid-metal-kit';

const WAYS = [
  { value: 'pour', label: 'Pour' }, { value: 'bead', label: 'Bead' }, { value: 'whirl', label: 'Whirl' },
  { value: 'melt', label: 'Melt' }, { value: 'burst', label: 'Burst' }, { value: 'spikes', label: 'Spikes' },
] as const satisfies ReadonlyArray<{ value: LiquidDigitsChange; label: string }>;

// One number, six ways to become the next.
export default function Changes() {
  const [way, setWay] = useState<LiquidDigitsChange>('burst'), [n, setN] = useState(2048);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v * 7 + 1361) % 9000 + 1000), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 56 }}>
      <LiquidDigits value={n} format={{ useGrouping: false }} change={way} size={112} />
      <LiquidTabs label="How the number changes" value={way} onChange={setWay} options={WAYS} />
    </div>
  );
}
\`\`\`

The first three are quiet enough for a loader. Keep the other three for a number that is an event: a final score, a total, a record. A change that is still running when the next value comes is finished first, only faster.

## Keeping its width

All numerals are equally wide, so a number stays where it is while it counts. With \`places\` it also takes at least that many places, and a loader holds its width from 0% to 100%. Without it, the box glides to its new width when the number gains or loses one, and whatever stands beside it moves along.

Where there is no room for the whole number at its \`size\`, such as on a phone, it is drawn smaller and never cut off.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidBar, LiquidDigits } from 'liquid-metal-kit';

// The number and a bar together, counting by themselves. \`places\` holds the width from 0% to 100%, and the number ends where the bar does.
export default function Loading() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDone((d) => (d >= 1 ? 0 : Math.min(1, d + 0.01 + Math.random() * 0.08))), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ width: 'min(300px, 100%)', gap: 16 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={48} style={{ alignSelf: 'flex-end' }} />
      <LiquidBar label="Loading" value={done} />
    </div>
  );
}
\`\`\`

## The numerals

The kit draws its own round numerals. With \`font\` it takes them from any font the page has loaded, in any weight.

\`\`\`tsx
import { LiquidDigits } from 'liquid-metal-kit';

const all = { useGrouping: false };

// The kit's own round numerals, and the same number set in a font of yours.
export default function Shapes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 30 }}>
      <LiquidDigits value={1234567890} format={all} size={64} />
      <LiquidDigits value={1234567890} format={all} size={64} font="900 ui-rounded, system-ui" material="gold" />
      <LiquidDigits value={1234567890} format={all} size={64} font="200 Helvetica Neue, Arial, sans-serif" material="chromatic" />
    </div>
  );
}
\`\`\`

## Any number

\`format\` takes the options of \`Intl.NumberFormat\`: money, separators, a fixed number of places.

\`\`\`tsx
import { useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

// Any number \`Intl.NumberFormat\` can write. A price, a count with its separator, and two places that always show.
export default function Kinds() {
  const [n, setN] = useState(1);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 26 }}>
      <div className="row" style={{ gap: 48, alignItems: 'flex-end' }}>
        <LiquidDigits value={48 * n} format={{ style: 'currency', currency: 'USD' }} size={52} material="gold" />
        <LiquidDigits value={1280 * n * n} size={52} material="chromatic" />
        <LiquidDigits value={(n * 7) % 60} format={{ minimumIntegerDigits: 2 }} size={52} material="graphite" />
      </div>
      <div className="row">
        <LiquidButton size="sm" variant="outline" disabled={n <= 1} onClick={() => setN(n - 1)}>One fewer</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setN(n + 1)}>One more</LiquidButton>
      </div>
    </div>
  );
}
\`\`\`

## In an effect

\`material\` takes a metal, a mix of your own, or one of the effects.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { gemSmoke, heatmap, LiquidDigits, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

// The same count in the three effects.
export default function Worn() {
  const [n, setN] = useState(27);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= 99 ? 10 : v + 9)), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="row" style={{ gap: 44 }}>
      <LiquidDigits value={n} size={84} material={smoke} />
      <LiquidDigits value={n} size={84} material={heat} />
      <LiquidDigits value={n} size={84} material={oil} />
    </div>
  );
}
\`\`\`

## A clock

Several can stand side by side.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidDigits } from 'liquid-metal-kit';

// A clock: three numbers side by side. Each second a front runs down through the seconds.
export default function Clock() {
  // No time until it is on the page: the page is built ahead, at another second.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const two = { minimumIntegerDigits: 2 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }} role="timer" aria-label="The time">
      <LiquidDigits value={now?.getHours() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getMinutes() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getSeconds() ?? 0} format={two} size={72} material="gold" />
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`value\` (required) | \`number\` |  | The current value. |
| \`format\` | \`Intl.NumberFormatOptions\` |  | How the number is written, as options of \`Intl.NumberFormat\`. |
| \`locales\` | \`Intl.LocalesArgument\` | \`'en-US'\` | Language the number is written in. |
| \`size\` | \`number\` | \`72\` | Height of the numerals, CSS px. Where there is no room for the whole number it is drawn smaller. |
| \`places\` | \`number\` | \`0\` | Fewest places it takes up. A loader with 4 keeps its width from 0% to 100%. |
| \`change\` | \`'pour' \\| 'bead' \\| 'whirl' \\| 'melt' \\| 'burst' \\| 'spikes'\` | \`'pour'\` | How one number becomes the next. |
| \`font\` | \`string\` |  | Numerals from a font of yours, as in CSS and without a size, such as \`900 ui-rounded\`. Left out, it draws its own round ones. |
| \`flowing\` | \`boolean\` | \`true\` | Whether the metal flows or rests. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidDigits\` also passes on every other attribute of a \`<span>\`.

## Accessibility

- Screen readers get the number as text. The metal is hidden from them.
- With reduced motion the new number is there at once.
- Without WebGL2 the number is set in still metal.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/loaders.tsx#L232"};export{o as default};
