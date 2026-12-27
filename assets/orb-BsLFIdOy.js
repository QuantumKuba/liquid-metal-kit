const o={slug:"orb",title:"Voice orb",description:"A voice for an assistant. A drop of metal that rests, listens, thinks and speaks, and moves with the sound.",component:"LiquidOrb",group:"Status",also:"assistant, AI, voice, speech, microphone, listening, speaking, audio, siri, chat",blocks:[{kind:"preview",name:"orb",raw:`import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;

export default function Assistant() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <LiquidOrb state={state} size={220} />
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidOrb</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> STATES</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'idle'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Resting'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'listening'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Listening'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'thinking'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Thinking'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'speaking'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Speaking'</span><span style="color:var(--code-foreground)"> }] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Assistant</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">state</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setState</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;(</span><span style="color:var(--code-token-keyword)">typeof</span><span style="color:var(--code-token-constant)"> STATES</span><span style="color:var(--code-foreground)">)[</span><span style="color:var(--code-token-constant)">number</span><span style="color:var(--code-foreground)">][</span><span style="color:var(--code-token-string-expression)">'value'</span><span style="color:var(--code-foreground)">]>(</span><span style="color:var(--code-token-string-expression)">'listening'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 20</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{state} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">220</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"What the assistant is doing"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">STATES</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{state} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setState} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"orb.tsx",tall:!0},{kind:"use",yes:["The face of a voice assistant or an AI chat: one orb that shows whose turn it is.","Any place where sound comes in or goes out: dictation, a call, a recording."],no:['Waiting that has nothing to do with a voice. Use a <a href="/liquid-metal-kit/docs/loader/">Loader</a>.',"More than one on a screen. There is one voice."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidOrb } from 'liquid-metal-kit';

<LiquidOrb state={busy ? 'thinking' : 'listening'} size={160} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidOrb } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{busy </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'thinking'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'listening'</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">160</span><span style="color:var(--code-foreground)">} /></span></span></code></pre>`,file:"orb.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The four states are told apart by where the metal goes, not by colour.</p>
<ul>
<li><strong>Resting.</strong> One round drop that breathes slowly.</li>
<li><strong>Listening.</strong> Sound comes in. The drop rings with it: its rim stands in waves, as liquid metal does on a plate that sound shakes. A quiet voice raises four points and a loud one six, and points and hollows change places with every beat. Rings of metal arrive from outside and sink into it.</li>
<li><strong>Thinking.</strong> The drop draws in, and three beads leave it and circle it.</li>
<li><strong>Speaking.</strong> Sound goes out. The whole drop swells with every syllable, its rim reaches further, and rings leave it.</li>
</ul>
<p>Every change of state runs on springs, so one pose flows into the next.</p>
<h2 id="three-variants">Three variants</h2><p><code>variant=&quot;drop&quot;</code> is the one above. The other two make more of the metal.</p>
<ul>
<li><strong>Ferrofluid.</strong> All spikes, as ferrofluid raises at a magnet. Each answers the sound a little differently, like the bands of a spectrum. They are fine while it listens, shoot far out while it speaks, and one crest of them goes round while it thinks.</li>
<li><strong>Drops.</strong> A drop with a cloud of nine smaller ones, moved by physics alone: a spring draws each to its place, its neighbours push it off, and sound throws it. Listening, they float round the drop and every sound pulls them into it. Speaking, they sit inside it and every syllable throws them off, further for louder, before they fall back. Thinking, they chase each other round it.</li>
</ul>
`},{kind:"preview",name:"orb-variants",raw:`import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;
const VARIANTS = [['drop', 'Drop'], ['ferrofluid', 'Ferrofluid'], ['drops', 'Drops']] as const;

// The three variants in the same state, each keeping its own rhythm as a voice would.
export default function Variants() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 14 }}>
      <div className="row" style={{ gap: 20 }}>
        {VARIANTS.map(([variant, name]) => (
          <div key={variant} className="col" style={{ alignItems: 'center', gap: 2 }}>
            <LiquidOrb variant={variant} state={state} size={184} label={name} />
            <span className="soft" style={{ fontSize: 13 }}>{name}</span>
          </div>
        ))}
      </div>
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidOrb</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> STATES</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'idle'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Resting'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'listening'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Listening'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'thinking'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Thinking'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'speaking'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Speaking'</span><span style="color:var(--code-foreground)"> }] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> VARIANTS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [[</span><span style="color:var(--code-token-string-expression)">'drop'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Drop'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'ferrofluid'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Ferrofluid'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'drops'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'Drops'</span><span style="color:var(--code-foreground)">]] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The three variants in the same state, each keeping its own rhythm as a voice would.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Variants</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">state</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setState</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;(</span><span style="color:var(--code-token-keyword)">typeof</span><span style="color:var(--code-token-constant)"> STATES</span><span style="color:var(--code-foreground)">)[</span><span style="color:var(--code-token-constant)">number</span><span style="color:var(--code-foreground)">][</span><span style="color:var(--code-token-string-expression)">'value'</span><span style="color:var(--code-foreground)">]>(</span><span style="color:var(--code-token-string-expression)">'listening'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 14</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 20</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        {</span><span style="color:var(--code-token-constant)">VARIANTS</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">(([variant</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> name]) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{variant} </span><span style="color:var(--code-token-function)">className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 2</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{variant} </span><span style="color:var(--code-token-function)">state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{state} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">184</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">            &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"soft"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 13</span><span style="color:var(--code-foreground)"> }}>{name}&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        ))}</span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"What the assistant is doing"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">STATES</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{state} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setState} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"orb-variants.tsx",tall:!0},{kind:"html",html:`<h2 id="following-the-sound">Following the sound</h2><p><code>level</code> is how loud the sound is now, from 0 to 1. Give it a number, or a ref that the orb reads on every frame without rendering again. Left out, the orb keeps a rhythm of its own, which is enough for a demo and for a voice you cannot measure.</p>
`},{kind:"preview",name:"orb-level",raw:`import { useState } from 'react';
import { LiquidOrb, LiquidSlider } from 'liquid-metal-kit';

// The same sound level given to one that listens and one that speaks. Drag it up and down as a voice would go.
export default function Loudness() {
  const [loud, setLoud] = useState(55);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 12 }}>
      <div className="row" style={{ gap: 36 }}>
        <LiquidOrb state="listening" level={loud / 100} size={170} label="Listening" />
        <LiquidOrb state="speaking" level={loud / 100} size={170} label="Speaking" />
      </div>
      <LiquidSlider label="How loud" value={loud} onChange={setLoud} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidOrb</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidSlider } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// The same sound level given to one that listens and one that speaks. Drag it up and down as a voice would go.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Loudness</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">loud</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setLoud</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">55</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 12</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 36</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"listening"</span><span style="color:var(--code-token-function)"> level</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{loud </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-token-constant)"> 100</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">170</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Listening"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"speaking"</span><span style="color:var(--code-token-function)"> level</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{loud </span><span style="color:var(--code-token-keyword)">/</span><span style="color:var(--code-token-constant)"> 100</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">170</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Speaking"</span><span style="color:var(--code-foreground)"> /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidSlider</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"How loud"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{loud} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setLoud} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(320px, 100%)'</span><span style="color:var(--code-foreground)"> }} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"orb-level.tsx"},{kind:"html",html:`<h2 id="a-real-microphone">A real microphone</h2><p><code>useLiquidLevel(stream)</code> measures a <code>MediaStream</code> and returns such a ref. Give it the microphone while the assistant listens, and the stream of the answering voice while it speaks.</p>
`},{kind:"preview",name:"orb-mic",raw:`import { useEffect, useState } from 'react';
import { LiquidButton, LiquidOrb, useLiquidLevel } from 'liquid-metal-kit';

// Your own voice: the microphone is asked for only when you press the button, and nothing is recorded or sent.
export default function Microphone() {
  const [stream, setStream] = useState<MediaStream | null>(null), [refused, setRefused] = useState(false);
  const level = useLiquidLevel(stream);
  useEffect(() => () => stream?.getTracks().forEach((t) => t.stop()), [stream]);
  const listen = async () => {
    if (stream) { setStream(null); return; }
    try { setStream(await navigator.mediaDevices.getUserMedia({ audio: true })); setRefused(false); } catch { setRefused(true); }
  };
  return (
    <div className="col" style={{ alignItems: 'center', gap: 16 }}>
      <LiquidOrb state={stream ? 'listening' : 'idle'} level={level} size={200} />
      <LiquidButton variant="outline" onClick={listen}>{stream ? 'Stop listening' : 'Listen to my microphone'}</LiquidButton>
      {refused && <span className="soft" role="status">The browser did not allow the microphone.</span>}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidOrb</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useLiquidLevel } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Your own voice: the microphone is asked for only when you press the button, and nothing is recorded or sent.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Microphone</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">stream</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setStream</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-function)">MediaStream</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-constant)"> null</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-constant)">null</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">refused</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setRefused</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-token-constant)"> level</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> useLiquidLevel</span><span style="color:var(--code-foreground)">(stream);</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-constant)"> stream</span><span style="color:var(--code-token-function)">?.getTracks</span><span style="color:var(--code-foreground)">()</span><span style="color:var(--code-token-function)">.forEach</span><span style="color:var(--code-foreground)">((t) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-function)">.stop</span><span style="color:var(--code-foreground)">())</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [stream]);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-token-function)"> listen</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-keyword)"> async</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    if</span><span style="color:var(--code-foreground)"> (stream) { </span><span style="color:var(--code-token-function)">setStream</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">null</span><span style="color:var(--code-foreground)">); </span><span style="color:var(--code-token-keyword)">return</span><span style="color:var(--code-foreground)">; }</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    try</span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-function)">setStream</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-keyword)">await</span><span style="color:var(--code-token-constant)"> navigator</span><span style="color:var(--code-token-function)">.</span><span style="color:var(--code-token-constant)">mediaDevices</span><span style="color:var(--code-token-function)">.getUserMedia</span><span style="color:var(--code-foreground)">({ audio</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> true</span><span style="color:var(--code-foreground)"> })); </span><span style="color:var(--code-token-function)">setRefused</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">false</span><span style="color:var(--code-foreground)">); } </span><span style="color:var(--code-token-keyword)">catch</span><span style="color:var(--code-foreground)"> { </span><span style="color:var(--code-token-function)">setRefused</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">true</span><span style="color:var(--code-foreground)">); }</span></span>
<span class="line"><span style="color:var(--code-foreground)">  };</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 16</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{stream </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'listening'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'idle'</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">level</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{level} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">200</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> variant</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"outline"</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{listen}>{stream </span><span style="color:var(--code-token-keyword)">?</span><span style="color:var(--code-token-string-expression)"> 'Stop listening'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Listen to my microphone'</span><span style="color:var(--code-foreground)">}&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {refused </span><span style="color:var(--code-token-keyword)">&#x26;&#x26;</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"soft"</span><span style="color:var(--code-token-function)"> role</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"status"</span><span style="color:var(--code-foreground)">>The browser did not allow the microphone.&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">>}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"orb-mic.tsx"},{kind:"html",html:'<h2 id="a-conversation">A conversation</h2>'},{kind:"preview",name:"orb-chat",raw:`import { useEffect, useState } from 'react';
import { LiquidOrb } from 'liquid-metal-kit';

const TURNS = [['listening', 'What should I cook tonight?', 2600], ['thinking', '', 1800], ['speaking', 'You have eggs, rice and spring onions. Fried rice takes ten minutes.', 3600], ['idle', '', 1600]] as const;

// A whole turn of a conversation, looping: it listens, thinks, answers, and rests.
export default function Conversation() {
  const [at, setAt] = useState(0), [state, words, wait] = TURNS[at];
  useEffect(() => {
    const t = setTimeout(() => setAt((at + 1) % TURNS.length), wait);
    return () => clearTimeout(t);
  }, [at, wait]);
  return (
    <div className="row" style={{ gap: 20, flexWrap: 'nowrap', width: 'min(460px, 100%)', justifyContent: 'flex-start' }}>
      <LiquidOrb state={state} size={96} />
      <p style={{ minHeight: 52, margin: 0 }} aria-live="polite">{words || (state === 'thinking' ? 'Thinking' : 'Say something')}</p>
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useEffect</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidOrb } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> TURNS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [[</span><span style="color:var(--code-token-string-expression)">'listening'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'What should I cook tonight?'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 2600</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'thinking'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> ''</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1800</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'speaking'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'You have eggs, rice and spring onions. Fried rice takes ten minutes.'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 3600</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'idle'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> ''</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> 1600</span><span style="color:var(--code-foreground)">]] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// A whole turn of a conversation, looping: it listens, thinks, answers, and rests.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Conversation</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">at</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setAt</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">state</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> words</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> wait</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-constant)"> TURNS</span><span style="color:var(--code-foreground)">[at];</span></span>
<span class="line"><span style="color:var(--code-token-function)">  useEffect</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    const</span><span style="color:var(--code-token-constant)"> t</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-token-function)"> setTimeout</span><span style="color:var(--code-foreground)">(() </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> setAt</span><span style="color:var(--code-foreground)">((at </span><span style="color:var(--code-token-keyword)">+</span><span style="color:var(--code-token-constant)"> 1</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">%</span><span style="color:var(--code-token-constant)"> TURNS</span><span style="color:var(--code-foreground)">.</span><span style="color:var(--code-token-constant)">length</span><span style="color:var(--code-foreground)">)</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> wait);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">    return</span><span style="color:var(--code-foreground)"> () </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-token-function)"> clearTimeout</span><span style="color:var(--code-foreground)">(t);</span></span>
<span class="line"><span style="color:var(--code-foreground)">  }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [at</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> wait]);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 20</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> flexWrap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'nowrap'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(460px, 100%)'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> justifyContent</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'flex-start'</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{state} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">96</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ minHeight</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 52</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> margin</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">aria-live</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"polite"</span><span style="color:var(--code-foreground)">>{words </span><span style="color:var(--code-token-keyword)">||</span><span style="color:var(--code-foreground)"> (state </span><span style="color:var(--code-token-keyword)">===</span><span style="color:var(--code-token-string-expression)"> 'thinking'</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-string-expression)"> 'Thinking'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'Say something'</span><span style="color:var(--code-foreground)">)}&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"orb-chat.tsx"},{kind:"html",html:`<h2 id="every-look">Every look</h2><p>It takes any <code>material</code>: a metal, a mix of your own, or one of the effects in any of their presets.</p>
`},{kind:"preview",name:"orb-effects",raw:`import { gemSmoke, heatmap, LiquidOrb, liquidMetal, molten } from 'liquid-metal-kit';

const LOOKS = [
  ['Gold', 'gold'], ['Orchid', liquidMetal({ metal: 'graphite', accent: ['#ff4fa3', '#8a4dff'], accentAmount: 0.7 })],
  ['Gem smoke, opal', gemSmoke({ preset: 'opal' })], ['Gem smoke, fire', gemSmoke({ preset: 'fire' })],
  ['Heatmap, infra', heatmap({ preset: 'infra' })], ['Heatmap, aurora', heatmap({ preset: 'aurora' })],
  ['Molten, oil', molten({ preset: 'oil' })], ['Molten, stripes', molten({ preset: 'stripes' })],
] as const;

// One voice in eight looks: two metals, and the three effects in two of their presets each.
export default function Looks() {
  return (
    <div className="row" style={{ gap: 18 }}>
      {LOOKS.map(([name, look], i) => (
        <div key={name} className="col" style={{ alignItems: 'center', gap: 4 }}>
          <LiquidOrb state={i % 2 === 0 ? 'speaking' : 'listening'} material={look} size={132} label={name} />
          <span className="soft" style={{ fontSize: 13 }}>{name}</span>
        </div>
      ))}
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { gemSmoke</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> heatmap</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidOrb</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> liquidMetal</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> molten } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> LOOKS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span></span>
<span class="line"><span style="color:var(--code-foreground)">  [</span><span style="color:var(--code-token-string-expression)">'Gold'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> 'gold'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Orchid'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> liquidMetal</span><span style="color:var(--code-foreground)">({ metal</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'graphite'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> accent</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'#ff4fa3'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-string-expression)"> '#8a4dff'</span><span style="color:var(--code-foreground)">]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> accentAmount</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 0.7</span><span style="color:var(--code-foreground)"> })]</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  [</span><span style="color:var(--code-token-string-expression)">'Gem smoke, opal'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> gemSmoke</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'opal'</span><span style="color:var(--code-foreground)"> })]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Gem smoke, fire'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> gemSmoke</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'fire'</span><span style="color:var(--code-foreground)"> })]</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  [</span><span style="color:var(--code-token-string-expression)">'Heatmap, infra'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> heatmap</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'infra'</span><span style="color:var(--code-foreground)"> })]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Heatmap, aurora'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> heatmap</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'aurora'</span><span style="color:var(--code-foreground)"> })]</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  [</span><span style="color:var(--code-token-string-expression)">'Molten, oil'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> molten</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'oil'</span><span style="color:var(--code-foreground)"> })]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-string-expression)">'Molten, stripes'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-function)"> molten</span><span style="color:var(--code-foreground)">({ preset</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'stripes'</span><span style="color:var(--code-foreground)"> })]</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// One voice in eight looks: two metals, and the three effects in two of their presets each.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Looks</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"row"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 18</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {</span><span style="color:var(--code-token-constant)">LOOKS</span><span style="color:var(--code-token-function)">.map</span><span style="color:var(--code-foreground)">(([name</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> look]</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> i) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> key</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} </span><span style="color:var(--code-token-function)">className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 4</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidOrb</span><span style="color:var(--code-token-function)"> state</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{i </span><span style="color:var(--code-token-keyword)">%</span><span style="color:var(--code-token-constant)"> 2</span><span style="color:var(--code-token-keyword)"> ===</span><span style="color:var(--code-token-constant)"> 0</span><span style="color:var(--code-token-keyword)"> ?</span><span style="color:var(--code-token-string-expression)"> 'speaking'</span><span style="color:var(--code-token-keyword)"> :</span><span style="color:var(--code-token-string-expression)"> 'listening'</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">material</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{look} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">132</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{name} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"soft"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ fontSize</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 13</span><span style="color:var(--code-foreground)"> }}>{name}&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      ))}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"orb-effects.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidOrb",table:{props:[{name:"state",type:"'idle' | 'listening' | 'thinking' | 'speaking'",required:!1,fallback:"'idle'",text:"What the assistant is doing."},{name:"level",type:"number | { readonly current: number }",required:!1,fallback:"",text:"How loud the sound is now, 0..1: a number, or a ref that is read on every frame, as `useLiquidLevel` gives. Left out, it keeps a rhythm of its own."},{name:"variant",type:"'drop' | 'ferrofluid' | 'drops'",required:!1,fallback:"'drop'",text:"`drop` is one body of metal that rings and swells. `ferrofluid` is all spikes, which the sound raises. `drops` is a drop with a cloud of smaller ones that sound pulls in and throws off."},{name:"size",type:"number",required:!1,fallback:"160",text:"Width and height, CSS px."},{name:"label",type:"string",required:!1,fallback:"'Assistant'",text:"Accessible name. The state is said after it."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is an image named by <code>label</code>, and the name ends with the state, such as &quot;Assistant: listening&quot;.</li>
<li>Say the important things in words too: a state that changes is not announced by itself.</li>
<li>With reduced motion it holds still in each state.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"three-variants",text:"Three variants"},{id:"following-the-sound",text:"Following the sound"},{id:"a-real-microphone",text:"A real microphone"},{id:"a-conversation",text:"A conversation"},{id:"every-look",text:"Every look"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Voice orb

A voice for an assistant. A drop of metal that rests, listens, thinks and speaks, and moves with the sound.

\`\`\`tsx
import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;

export default function Assistant() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <LiquidOrb state={state} size={220} />
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}
\`\`\`

## When to use it

- The face of a voice assistant or an AI chat: one orb that shows whose turn it is.
- Any place where sound comes in or goes out: dictation, a call, a recording.

Not for:

- Waiting that has nothing to do with a voice. Use a [Loader](https://quantumkuba.github.io/liquid-metal-kit/docs/loader.md).
- More than one on a screen. There is one voice.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidOrb } from 'liquid-metal-kit';

<LiquidOrb state={busy ? 'thinking' : 'listening'} size={160} />
\`\`\`

## Motion

The four states are told apart by where the metal goes, not by colour.

- **Resting.** One round drop that breathes slowly.
- **Listening.** Sound comes in. The drop rings with it: its rim stands in waves, as liquid metal does on a plate that sound shakes. A quiet voice raises four points and a loud one six, and points and hollows change places with every beat. Rings of metal arrive from outside and sink into it.
- **Thinking.** The drop draws in, and three beads leave it and circle it.
- **Speaking.** Sound goes out. The whole drop swells with every syllable, its rim reaches further, and rings leave it.

Every change of state runs on springs, so one pose flows into the next.

## Three variants

\`variant="drop"\` is the one above. The other two make more of the metal.

- **Ferrofluid.** All spikes, as ferrofluid raises at a magnet. Each answers the sound a little differently, like the bands of a spectrum. They are fine while it listens, shoot far out while it speaks, and one crest of them goes round while it thinks.
- **Drops.** A drop with a cloud of nine smaller ones, moved by physics alone: a spring draws each to its place, its neighbours push it off, and sound throws it. Listening, they float round the drop and every sound pulls them into it. Speaking, they sit inside it and every syllable throws them off, further for louder, before they fall back. Thinking, they chase each other round it.

\`\`\`tsx
import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;
const VARIANTS = [['drop', 'Drop'], ['ferrofluid', 'Ferrofluid'], ['drops', 'Drops']] as const;

// The three variants in the same state, each keeping its own rhythm as a voice would.
export default function Variants() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 14 }}>
      <div className="row" style={{ gap: 20 }}>
        {VARIANTS.map(([variant, name]) => (
          <div key={variant} className="col" style={{ alignItems: 'center', gap: 2 }}>
            <LiquidOrb variant={variant} state={state} size={184} label={name} />
            <span className="soft" style={{ fontSize: 13 }}>{name}</span>
          </div>
        ))}
      </div>
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}
\`\`\`

## Following the sound

\`level\` is how loud the sound is now, from 0 to 1. Give it a number, or a ref that the orb reads on every frame without rendering again. Left out, the orb keeps a rhythm of its own, which is enough for a demo and for a voice you cannot measure.

\`\`\`tsx
import { useState } from 'react';
import { LiquidOrb, LiquidSlider } from 'liquid-metal-kit';

// The same sound level given to one that listens and one that speaks. Drag it up and down as a voice would go.
export default function Loudness() {
  const [loud, setLoud] = useState(55);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 12 }}>
      <div className="row" style={{ gap: 36 }}>
        <LiquidOrb state="listening" level={loud / 100} size={170} label="Listening" />
        <LiquidOrb state="speaking" level={loud / 100} size={170} label="Speaking" />
      </div>
      <LiquidSlider label="How loud" value={loud} onChange={setLoud} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
\`\`\`

## A real microphone

\`useLiquidLevel(stream)\` measures a \`MediaStream\` and returns such a ref. Give it the microphone while the assistant listens, and the stream of the answering voice while it speaks.

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidButton, LiquidOrb, useLiquidLevel } from 'liquid-metal-kit';

// Your own voice: the microphone is asked for only when you press the button, and nothing is recorded or sent.
export default function Microphone() {
  const [stream, setStream] = useState<MediaStream | null>(null), [refused, setRefused] = useState(false);
  const level = useLiquidLevel(stream);
  useEffect(() => () => stream?.getTracks().forEach((t) => t.stop()), [stream]);
  const listen = async () => {
    if (stream) { setStream(null); return; }
    try { setStream(await navigator.mediaDevices.getUserMedia({ audio: true })); setRefused(false); } catch { setRefused(true); }
  };
  return (
    <div className="col" style={{ alignItems: 'center', gap: 16 }}>
      <LiquidOrb state={stream ? 'listening' : 'idle'} level={level} size={200} />
      <LiquidButton variant="outline" onClick={listen}>{stream ? 'Stop listening' : 'Listen to my microphone'}</LiquidButton>
      {refused && <span className="soft" role="status">The browser did not allow the microphone.</span>}
    </div>
  );
}
\`\`\`

## A conversation

\`\`\`tsx
import { useEffect, useState } from 'react';
import { LiquidOrb } from 'liquid-metal-kit';

const TURNS = [['listening', 'What should I cook tonight?', 2600], ['thinking', '', 1800], ['speaking', 'You have eggs, rice and spring onions. Fried rice takes ten minutes.', 3600], ['idle', '', 1600]] as const;

// A whole turn of a conversation, looping: it listens, thinks, answers, and rests.
export default function Conversation() {
  const [at, setAt] = useState(0), [state, words, wait] = TURNS[at];
  useEffect(() => {
    const t = setTimeout(() => setAt((at + 1) % TURNS.length), wait);
    return () => clearTimeout(t);
  }, [at, wait]);
  return (
    <div className="row" style={{ gap: 20, flexWrap: 'nowrap', width: 'min(460px, 100%)', justifyContent: 'flex-start' }}>
      <LiquidOrb state={state} size={96} />
      <p style={{ minHeight: 52, margin: 0 }} aria-live="polite">{words || (state === 'thinking' ? 'Thinking' : 'Say something')}</p>
    </div>
  );
}
\`\`\`

## Every look

It takes any \`material\`: a metal, a mix of your own, or one of the effects in any of their presets.

\`\`\`tsx
import { gemSmoke, heatmap, LiquidOrb, liquidMetal, molten } from 'liquid-metal-kit';

const LOOKS = [
  ['Gold', 'gold'], ['Orchid', liquidMetal({ metal: 'graphite', accent: ['#ff4fa3', '#8a4dff'], accentAmount: 0.7 })],
  ['Gem smoke, opal', gemSmoke({ preset: 'opal' })], ['Gem smoke, fire', gemSmoke({ preset: 'fire' })],
  ['Heatmap, infra', heatmap({ preset: 'infra' })], ['Heatmap, aurora', heatmap({ preset: 'aurora' })],
  ['Molten, oil', molten({ preset: 'oil' })], ['Molten, stripes', molten({ preset: 'stripes' })],
] as const;

// One voice in eight looks: two metals, and the three effects in two of their presets each.
export default function Looks() {
  return (
    <div className="row" style={{ gap: 18 }}>
      {LOOKS.map(([name, look], i) => (
        <div key={name} className="col" style={{ alignItems: 'center', gap: 4 }}>
          <LiquidOrb state={i % 2 === 0 ? 'speaking' : 'listening'} material={look} size={132} label={name} />
          <span className="soft" style={{ fontSize: 13 }}>{name}</span>
        </div>
      ))}
    </div>
  );
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`state\` | \`'idle' \\| 'listening' \\| 'thinking' \\| 'speaking'\` | \`'idle'\` | What the assistant is doing. |
| \`level\` | \`number \\| { readonly current: number }\` |  | How loud the sound is now, 0..1: a number, or a ref that is read on every frame, as \`useLiquidLevel\` gives. Left out, it keeps a rhythm of its own. |
| \`variant\` | \`'drop' \\| 'ferrofluid' \\| 'drops'\` | \`'drop'\` | \`drop\` is one body of metal that rings and swells. \`ferrofluid\` is all spikes, which the sound raises. \`drops\` is a drop with a cloud of smaller ones that sound pulls in and throws off. |
| \`size\` | \`number\` | \`160\` | Width and height, CSS px. |
| \`label\` | \`string\` | \`'Assistant'\` | Accessible name. The state is said after it. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidOrb\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- It is an image named by \`label\`, and the name ends with the state, such as "Assistant: listening".
- Say the important things in words too: a state that changes is not announced by itself.
- With reduced motion it holds still in each state.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/orb.tsx#L35"};export{o as default};
