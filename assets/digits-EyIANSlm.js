const o={slug:"digits",title:"Digits",description:"A number in one piece of metal, with smooth round numerals. When it changes, the new number is poured down through the old one.",component:"LiquidDigits",group:"Status",also:"percent, percentage, number, numerals, counter, loader, clock, chrome type",blocks:[{kind:"preview",name:"digits",raw:`import { useEffect, useState } from 'react';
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
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={104} />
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
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'percent'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">places</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">4</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">104</span><span style="color:var(--code-foreground)">} /></span></span>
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
<p>When the value changes, the new number is poured in from the top. A front runs down through the piece: above it the metal already has its new shape, below it still the old one, and at the front itself the two run together in a swell. Numerals that stay the same only bulge for a moment as the front passes through them.</p>
<p>Each numeral is shaped once and kept. A change only sets shapes it already has side by side, so nothing is measured or read back while the page is running.</p>
<h2 id="keeping-its-width">Keeping its width</h2><p>With <code>places</code> the number always takes at least that many places. A loader then holds its width from 0% to 100%.</p>
`},{kind:"preview",name:"digits-loader",raw:`import { useEffect, useState } from 'react';
import { LiquidBar, LiquidDigits } from 'liquid-metal-kit';

// The number and a bar together, counting by themselves. \`places\` holds the width from 0% to 100%.
export default function Loading() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDone((d) => (d >= 1 ? 0 : Math.min(1, d + 0.01 + Math.random() * 0.08))), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ width: 'min(300px, 100%)', gap: 16 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={48} />
      <LiquidBar label="Loading" value={done} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidBar</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidDigits } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The number and a bar together, counting by themselves. \`places\` holds the width from 0% to 100%.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Loading</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">done</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setDone</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setInterval</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setDone</span><span style="color:var(--code-foreground)">((d) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (d </span><span style="color:var(--code-token-keyword)">>=</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.min</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> d </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 0.01</span><span style="color:var(--code-token-keyword)"> +</span><span style="color:var(--code-token-constant)"> Math</span><span style="color:var(--code-token-function)">.random</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">*</span><span style="color:var(--code-token-constant)"> 0.08</span><span style="color:var(--code-foreground)">)))</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 800</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearInterval</span><span style="color:var(--code-foreground)">(t);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> []);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(300px, 100%)'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{done} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ style</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'percent'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">places</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">4</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">48</span><span style="color:var(--code-foreground)">} /></span></span>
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
      <b style={{ fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getMinutes() ?? 0} format={two} size={72} />
      <b style={{ fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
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
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 44</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> lineHeight</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> color</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'var(--soft)'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-foreground)">>:&#x3C;/</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">now</span><span style="color:var(--code-token-function)">?.getMinutes</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">??</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{two} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 44</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> lineHeight</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> color</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'var(--soft)'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-foreground)">>:&#x3C;/</span><span style="color:var(--code-token-string-expression)">b</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">now</span><span style="color:var(--code-token-function)">?.getSeconds</span><span style="color:var(--code-foreground)">() </span><span style="color:var(--code-token-keyword)">??</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">format</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{two} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">72</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"gold"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"digits-clock.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidDigits",table:{props:[{name:"value",type:"number",required:!0,fallback:"",text:"The current value."},{name:"format",type:"Intl.NumberFormatOptions",required:!1,fallback:"",text:"How the number is written, as options of `Intl.NumberFormat`."},{name:"locales",type:"Intl.LocalesArgument",required:!1,fallback:"'en-US'",text:"Language the number is written in."},{name:"size",type:"number",required:!1,fallback:"72",text:"Height of the numerals, CSS px."},{name:"places",type:"number",required:!1,fallback:"0",text:"Fewest places it takes up. A loader with 4 keeps its width from 0% to 100%."},{name:"font",type:"string",required:!1,fallback:"",text:"Numerals from a font of yours, as in CSS and without a size, such as `900 ui-rounded`. Left out, it draws its own round ones."},{name:"flowing",type:"boolean",required:!1,fallback:"true",text:"Whether the metal flows or rests."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"span"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>Screen readers get the number as text. The metal is hidden from them.</li>
<li>With reduced motion the new number is there at once.</li>
<li>Without WebGL2 the number is set in still metal.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"keeping-its-width",text:"Keeping its width"},{id:"the-numerals",text:"The numerals"},{id:"any-number",text:"Any number"},{id:"in-an-effect",text:"In an effect"},{id:"a-clock",text:"A clock"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Digits

A number in one piece of metal, with smooth round numerals. When it changes, the new number is poured down through the old one.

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
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={104} />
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

When the value changes, the new number is poured in from the top. A front runs down through the piece: above it the metal already has its new shape, below it still the old one, and at the front itself the two run together in a swell. Numerals that stay the same only bulge for a moment as the front passes through them.

Each numeral is shaped once and kept. A change only sets shapes it already has side by side, so nothing is measured or read back while the page is running.

## Keeping its width

With \`places\` the number always takes at least that many places. A loader then holds its width from 0% to 100%.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidBar, LiquidDigits } from 'liquid-metal-kit';

// The number and a bar together, counting by themselves. \`places\` holds the width from 0% to 100%.
export default function Loading() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDone((d) => (d >= 1 ? 0 : Math.min(1, d + 0.01 + Math.random() * 0.08))), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ width: 'min(300px, 100%)', gap: 16 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={48} />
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
      <b style={{ fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getMinutes() ?? 0} format={two} size={72} />
      <b style={{ fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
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
| \`size\` | \`number\` | \`72\` | Height of the numerals, CSS px. |
| \`places\` | \`number\` | \`0\` | Fewest places it takes up. A loader with 4 keeps its width from 0% to 100%. |
| \`font\` | \`string\` |  | Numerals from a font of yours, as in CSS and without a size, such as \`900 ui-rounded\`. Left out, it draws its own round ones. |
| \`flowing\` | \`boolean\` | \`true\` | Whether the metal flows or rests. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidDigits\` also passes on every other attribute of a \`<span>\`.

## Accessibility

- Screen readers get the number as text. The metal is hidden from them.
- With reduced motion the new number is there at once.
- Without WebGL2 the number is set in still metal.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/loaders.tsx#L193"};export{o as default};
