const o={slug:"magnet",title:"Magnet",description:"What it holds leans towards the pointer as the pointer comes near, and swings back when it leaves.",component:"LiquidMagnet",group:"Magnets",also:"magnetic button, attract, repel, hover, pull",blocks:[{kind:"preview",name:"magnet",raw:`import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

export default function Near() {
  return (
    <div className="row" style={{ gap: 40 }}>
      <LiquidMagnet><LiquidButton size="lg">Come closer</LiquidButton></LiquidMagnet>
      <LiquidMagnet pole="push"><LiquidButton size="lg" variant="outline">Keep away</LiquidButton></LiquidMagnet>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidMagnet } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Near</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 40</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-foreground)">>Come closer&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-token-function)"> pole</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"push"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-foreground)">>Keep away&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"magnet.tsx"},{kind:"use",yes:["The main action of a page, so that it meets the pointer halfway.","Small round controls in a row, such as a dock."],no:["Text fields, or anything people aim at precisely. A target that moves is harder to hit.","Rows of a list or a table."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidMagnet, LiquidButton } from 'liquid-metal-kit';

<LiquidMagnet><LiquidButton onClick={share}>Share</LiquidButton></LiquidMagnet>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidMagnet</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{share}>Share&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"magnet.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The pull begins <code>reach</code> pixels from the edge and is strongest at the edge itself. The element moves at most <code>pull</code> pixels, on a spring, so it overshoots a little and settles. With <code>pole=&quot;push&quot;</code> it backs away instead.</p>
<p>On a touch screen it answers a finger held on it or beside it, within the same <code>reach</code>. A finger that sets off sideways or slowly moves the magnet, and a flick up or down still scrolls the page.</p>
<p>It moves a wrapper and not the element&#39;s box, so nothing around it shifts. It uses no WebGL and works on any element.</p>
<h2 id="how-far-and-how-hard">How far and how hard</h2>`},{kind:"preview",name:"magnet-strength",raw:`import { LiquidMagnet, LiquidMark } from 'liquid-metal-kit';

const STAR = 'M12 1l3.2 7.4 8 .7-6.1 5.3 1.9 7.9L12 18.1 5 22.300l1.900-7.900L.8 9.100l8-.700z';

// The further it reaches and the harder it pulls, the earlier and the further each one comes.
export default function Strength() {
  return (
    <div className="row" style={{ gap: 56 }}>
      {[[50, 6], [90, 16], [150, 34]].map(([reach, pull]) => (
        <div key={reach} className="col" style={{ alignItems: 'center', gap: 10 }}>
          <LiquidMagnet reach={reach} pull={pull}><LiquidMark path={STAR} viewBox={[24, 24]} size={56} label={\`Star that moves \${pull} pixels\`} /></LiquidMagnet>
          <span className="soft" style={{ fontSize: 13 }}>{pull}px from {reach}px</span>
        </div>
      ))}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidMagnet</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidMark } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> STAR</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-string-expression)"> 'M12 1l3.2 7.4 8 .7-6.1 5.3 1.9 7.9L12 18.1 5 22.300l1.900-7.900L.8 9.100l8-.700z'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The further it reaches and the harder it pulls, the earlier and the further each one comes.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Strength</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 56</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {[[</span><span style="color:var(--code-token-constant)">50</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 6</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">90</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">150</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 34</span><span style="color:var(--code-foreground)">]]</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">(([reach</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> pull]) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{reach} </span><span style="color:var(--code-token-function)">className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 10</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-token-function)"> reach</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{reach} </span><span style="color:var(--code-token-function)">pull</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{pull}>&#x3C;</span><span style="color:var(--code-token-constant)">LiquidMark</span><span style="color:var(--code-token-function)"> path</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">STAR</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span><span style="color:var(--code-token-constant)">24</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 24</span><span style="color:var(--code-foreground)">]} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">56</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-string-expression)">\`Star that moves </span><span style="color:var(--code-token-keyword)">\${</span><span style="color:var(--code-foreground)">pull</span><span style="color:var(--code-token-keyword)">}</span><span style="color:var(--code-token-string-expression)"> pixels\`</span><span style="color:var(--code-foreground)">} />&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"soft"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 13</span><span style="color:var(--code-foreground)"> }}>{pull}px from {reach}px&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      ))}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"magnet-strength.tsx"},{kind:"html",html:'<h2 id="a-row-of-them">A row of them</h2>'},{kind:"preview",name:"magnet-dock",raw:`import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const ACTIONS = [['Home', 'M3 8l6-5 6 5v7H3z'], ['Search', 'M8 13A5 5 0 1 0 8 3a5 5 0 0 0 0 10zM12 12l3.500 3.500'], ['Add', 'M9 4v10M4 9h10'], ['Alerts', 'M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3'], ['You', 'M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z']];

// A row of round buttons: each leans out of line towards the pointer as it passes.
export default function Dock() {
  return (
    <div className="row" style={{ gap: 14 }}>
      {ACTIONS.map(([name, d]) => (
        <LiquidMagnet key={name} reach={60} pull={10}>
          <LiquidButton variant="outline" size="lg" radius={24} aria-label={name} icon={icon(d)} />
        </LiquidMagnet>
      ))}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidMagnet } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> (d</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> string</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-token-function)"> aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-token-function)"> width</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"18"</span><span style="color:var(--code-token-function)"> height</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"18"</span><span style="color:var(--code-token-function)"> viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"0 0 18 18"</span><span style="color:var(--code-token-function)"> fill</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"none"</span><span style="color:var(--code-token-function)"> stroke</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"currentColor"</span><span style="color:var(--code-token-function)"> strokeWidth</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"1.6"</span><span style="color:var(--code-token-function)"> strokeLinecap</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"round"</span><span style="color:var(--code-token-function)"> strokeLinejoin</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"round"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">path</span><span style="color:var(--code-token-function)"> d</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{d} />&#x3C;/</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-foreground)">>;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> ACTIONS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [[</span><span style="color:var(--code-token-string-expression)">'Home'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'M3 8l6-5 6 5v7H3z'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Search'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'M8 13A5 5 0 1 0 8 3a5 5 0 0 0 0 10zM12 12l3.500 3.500'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Add'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'M9 4v10M4 9h10'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Alerts'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'You'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z'</span><span style="color:var(--code-foreground)">]];</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// A row of round buttons: each leans out of line towards the pointer as it passes.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Dock</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 14</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {</span><span style="color:var(--code-token-constant)">ACTIONS</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">(([name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> d]) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} </span><span style="color:var(--code-token-function)">reach</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">60</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">pull</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">10</span><span style="color:var(--code-foreground)">}></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> radius</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">24</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">aria-label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} </span><span style="color:var(--code-token-function)">icon</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-function)">icon</span><span style="color:var(--code-foreground)">(d)} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidMagnet</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      ))}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"magnet-dock.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidMagnet",table:{props:[{name:"children",type:"ReactNode",required:!0,fallback:"",text:"What it holds."},{name:"reach",type:"number",required:!1,fallback:"80",text:"How far from its edge it starts to feel the pointer, CSS px."},{name:"pull",type:"number",required:!1,fallback:"14",text:"The most it moves, CSS px."},{name:"pole",type:"'pull' | 'push'",required:!1,fallback:"'pull'",text:"`pull` leans towards the pointer, `push` shies away from it."},{name:"disabled",type:"boolean",required:!1,fallback:"",text:"Turns it off."}],rest:"span"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It never moves under the keyboard: focus and Tab leave it still.</li>
<li>Reduced motion turns it off.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"how-far-and-how-hard",text:"How far and how hard"},{id:"a-row-of-them",text:"A row of them"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Magnet

What it holds leans towards the pointer as the pointer comes near, and swings back when it leaves.

\`\`\`tsx
import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

export default function Near() {
  return (
    <div className="row" style={{ gap: 40 }}>
      <LiquidMagnet><LiquidButton size="lg">Come closer</LiquidButton></LiquidMagnet>
      <LiquidMagnet pole="push"><LiquidButton size="lg" variant="outline">Keep away</LiquidButton></LiquidMagnet>
    </div>
  );
}
\`\`\`

## When to use it

- The main action of a page, so that it meets the pointer halfway.
- Small round controls in a row, such as a dock.

Not for:

- Text fields, or anything people aim at precisely. A target that moves is harder to hit.
- Rows of a list or a table.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidMagnet, LiquidButton } from 'liquid-metal-kit';

<LiquidMagnet><LiquidButton onClick={share}>Share</LiquidButton></LiquidMagnet>
\`\`\`

## Motion

The pull begins \`reach\` pixels from the edge and is strongest at the edge itself. The element moves at most \`pull\` pixels, on a spring, so it overshoots a little and settles. With \`pole="push"\` it backs away instead.

On a touch screen it answers a finger held on it or beside it, within the same \`reach\`. A finger that sets off sideways or slowly moves the magnet, and a flick up or down still scrolls the page.

It moves a wrapper and not the element's box, so nothing around it shifts. It uses no WebGL and works on any element.

## How far and how hard

\`\`\`tsx
import { LiquidMagnet, LiquidMark } from 'liquid-metal-kit';

const STAR = 'M12 1l3.2 7.4 8 .7-6.1 5.3 1.9 7.9L12 18.1 5 22.300l1.900-7.900L.8 9.100l8-.700z';

// The further it reaches and the harder it pulls, the earlier and the further each one comes.
export default function Strength() {
  return (
    <div className="row" style={{ gap: 56 }}>
      {[[50, 6], [90, 16], [150, 34]].map(([reach, pull]) => (
        <div key={reach} className="col" style={{ alignItems: 'center', gap: 10 }}>
          <LiquidMagnet reach={reach} pull={pull}><LiquidMark path={STAR} viewBox={[24, 24]} size={56} label={\`Star that moves \${pull} pixels\`} /></LiquidMagnet>
          <span className="soft" style={{ fontSize: 13 }}>{pull}px from {reach}px</span>
        </div>
      ))}
    </div>
  );
}
\`\`\`

## A row of them

\`\`\`tsx
import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const ACTIONS = [['Home', 'M3 8l6-5 6 5v7H3z'], ['Search', 'M8 13A5 5 0 1 0 8 3a5 5 0 0 0 0 10zM12 12l3.500 3.500'], ['Add', 'M9 4v10M4 9h10'], ['Alerts', 'M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3'], ['You', 'M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z']];

// A row of round buttons: each leans out of line towards the pointer as it passes.
export default function Dock() {
  return (
    <div className="row" style={{ gap: 14 }}>
      {ACTIONS.map(([name, d]) => (
        <LiquidMagnet key={name} reach={60} pull={10}>
          <LiquidButton variant="outline" size="lg" radius={24} aria-label={name} icon={icon(d)} />
        </LiquidMagnet>
      ))}
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`children\` (required) | \`ReactNode\` |  | What it holds. |
| \`reach\` | \`number\` | \`80\` | How far from its edge it starts to feel the pointer, CSS px. |
| \`pull\` | \`number\` | \`14\` | The most it moves, CSS px. |
| \`pole\` | \`'pull' \\| 'push'\` | \`'pull'\` | \`pull\` leans towards the pointer, \`push\` shies away from it. |
| \`disabled\` | \`boolean\` |  | Turns it off. |

\`LiquidMagnet\` also passes on every other attribute of a \`<span>\`.

## Accessibility

- It never moves under the keyboard: focus and Tab leave it still.
- Reduced motion turns it off.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/magnet.tsx#L23"};export{o as default};
