const o={slug:"tabs",title:"Tabs",description:"Pick one of a few. The metal frame pulls itself across, and you can hold it and drag it there yourself.",component:"LiquidTabs",group:"Moving around",also:"segmented control, toggle group, radio, pills",blocks:[{kind:"preview",name:"tabs",raw:`import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const VIEWS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const;

export default function Calendar() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  return <LiquidTabs label="Calendar view" options={VIEWS} value={view} onChange={setView} />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> VIEWS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'day'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Day'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'week'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Week'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'month'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Month'</span><span style="color:var(--code-foreground)"> }] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Calendar</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">view</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setView</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-string-expression)">'day'</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-string-expression)"> 'week'</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-string-expression)"> 'month'</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'week'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Calendar view"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">VIEWS</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{view} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setView} />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"tabs.tsx"},{kind:"use",yes:["Two to five choices that should all be in view.","Switching how the same thing is shown, such as day, week and month."],no:['The main sections of an app. Use a <a href="/liquid-metal-kit/docs/tab-bar/">Tab bar</a>.','More than five, or long names. Use a <a href="/liquid-metal-kit/docs/select/">Select</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidTabs } from 'liquid-metal-kit';

<LiquidTabs label="View" value={view} onChange={setView}
  options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"View"</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{view} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setView}</span></span>
<span class="line"><span style="color:var(--code-token-function)">  options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'all'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'All'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'mine'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Mine'</span><span style="color:var(--code-foreground)"> }]} /></span></span></code></pre>`,file:"tabs.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets. On its way it lifts a little, and sets down when it arrives.</p>
<h2 id="hold-and-drag">Hold and drag</h2><p>Press the frame and hold: it lifts, thickens and the label under it grows. Drag it along and it follows the finger, with its tail stretching behind. Let go and it settles on the nearest choice. Holding another choice for a moment brings the frame over to it first. A quick click still works as ever.</p>
`},{kind:"preview",name:"tabs-count",raw:`import { useState } from 'react';
import { LiquidDigits, LiquidTabs } from 'liquid-metal-kit';

const RANGES = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] as const;
const DISTANCE = { day: 8.4, week: 52.1, month: 214, year: 2480 };

// Hold the frame and drag it along: the metal runs from one figure into the next.
export default function Distance() {
  const [range, setRange] = useState<keyof typeof DISTANCE>('week');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <LiquidDigits value={DISTANCE[range]} size={56} />
        <span className="soft">km this {range}</span>
      </div>
      <LiquidTabs label="Range" size="lg" options={RANGES} value={range} onChange={setRange} />
    </div>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidDigits</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> RANGES</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'day'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Day'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'week'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Week'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'month'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Month'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'year'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Year'</span><span style="color:var(--code-foreground)"> }] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> DISTANCE</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> { day</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 8.4</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> week</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 52.1</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> month</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 214</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> year</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 2480</span><span style="color:var(--code-foreground)"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-comment)">// Hold the frame and drag it along: the metal runs from one figure into the next.</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Distance</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">range</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setRange</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-keyword)">keyof</span><span style="color:var(--code-token-keyword)"> typeof</span><span style="color:var(--code-token-constant)"> DISTANCE</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'week'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"col"</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'center'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 22</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ display</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'flex'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> alignItems</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'baseline'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> gap</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 8</span><span style="color:var(--code-foreground)"> }}></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-constant)">LiquidDigits</span><span style="color:var(--code-token-function)"> value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">DISTANCE</span><span style="color:var(--code-foreground)">[range]} </span><span style="color:var(--code-token-function)">size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">56</span><span style="color:var(--code-foreground)">} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-token-function)"> className</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"soft"</span><span style="color:var(--code-foreground)">>km this {range}&#x3C;/</span><span style="color:var(--code-token-string-expression)">span</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Range"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">RANGES</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{range} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setRange} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-string-expression)">div</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"tabs-count.tsx"},{kind:"html",html:`<h2 id="icons-and-sizes">Icons and sizes</h2><p>An option may have an <code>icon</code>. <code>size</code> sets the height of the options; leave it out and your own CSS decides.</p>
`},{kind:"preview",name:"tabs-icons",raw:`import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const VIEWS = [
  { value: 'list', label: 'List', icon: icon('M3 4h10M3 8h10M3 12h10') },
  { value: 'board', label: 'Board', icon: icon('M3 3h4v10H3zM9 3h4v6H9z') },
  { value: 'chart', label: 'Chart', icon: icon('M3 13V8M8 13V3M13 13V6') },
] as const;

export default function Layout() {
  const [view, setView] = useState<'list' | 'board' | 'chart'>('board');
  return <LiquidTabs label="Layout" size="lg" options={VIEWS} value={view} onChange={setView} />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> (d</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> string</span><span style="color:var(--code-foreground)">) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-token-function)"> aria-hidden</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"true"</span><span style="color:var(--code-token-function)"> width</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"16"</span><span style="color:var(--code-token-function)"> height</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"16"</span><span style="color:var(--code-token-function)"> viewBox</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"0 0 16 16"</span><span style="color:var(--code-token-function)"> fill</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"none"</span><span style="color:var(--code-token-function)"> stroke</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"currentColor"</span><span style="color:var(--code-token-function)"> strokeWidth</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"1.6"</span><span style="color:var(--code-token-function)"> strokeLinecap</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"round"</span><span style="color:var(--code-token-function)"> strokeLinejoin</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"round"</span><span style="color:var(--code-foreground)">>&#x3C;</span><span style="color:var(--code-token-string-expression)">path</span><span style="color:var(--code-token-function)"> d</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{d} />&#x3C;/</span><span style="color:var(--code-token-string-expression)">svg</span><span style="color:var(--code-foreground)">>;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> VIEWS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'list'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'List'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'M3 4h10M3 8h10M3 12h10'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'board'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Board'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'M3 3h4v10H3zM9 3h4v6H9z'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'chart'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Chart'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> icon</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-function)"> icon</span><span style="color:var(--code-foreground)">(</span><span style="color:var(--code-token-string-expression)">'M3 13V8M8 13V3M13 13V6'</span><span style="color:var(--code-foreground)">) }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Layout</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">view</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setView</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-string-expression)">'list'</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-string-expression)"> 'board'</span><span style="color:var(--code-token-keyword)"> |</span><span style="color:var(--code-token-string-expression)"> 'chart'</span><span style="color:var(--code-foreground)">>(</span><span style="color:var(--code-token-string-expression)">'board'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Layout"</span><span style="color:var(--code-token-function)"> size</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"lg"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">VIEWS</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{view} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setView} />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"tabs-icons.tsx"},{kind:"html",html:`<h2 id="stacked">Stacked</h2><p><code>orientation=&quot;vertical&quot;</code> stacks the choices, and the frame is dragged up and down. With <code>name</code> the value is submitted with a form.</p>
`},{kind:"preview",name:"tabs-vertical",raw:`import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const PLANS = [{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'studio', label: 'Studio' }, { value: 'company', label: 'Company' }] as const;

export default function Plan() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]['value']>('team');
  return <LiquidTabs label="Plan" orientation="vertical" name="plan" options={PLANS} value={plan} onChange={setPlan} style={{ width: 160 }} />;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { useState } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'react'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidTabs } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">const</span><span style="color:var(--code-token-constant)"> PLANS</span><span style="color:var(--code-token-keyword)"> =</span><span style="color:var(--code-foreground)"> [{ value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'free'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Free'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'team'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Team'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'studio'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Studio'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> { value</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'company'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> label</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Company'</span><span style="color:var(--code-foreground)"> }] </span><span style="color:var(--code-token-keyword)">as</span><span style="color:var(--code-token-keyword)"> const</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Plan</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  const</span><span style="color:var(--code-foreground)"> [</span><span style="color:var(--code-token-constant)">plan</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-token-constant)"> setPlan</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-function)"> useState</span><span style="color:var(--code-foreground)">&#x3C;(</span><span style="color:var(--code-token-keyword)">typeof</span><span style="color:var(--code-token-constant)"> PLANS</span><span style="color:var(--code-foreground)">)[</span><span style="color:var(--code-token-constant)">number</span><span style="color:var(--code-foreground)">][</span><span style="color:var(--code-token-string-expression)">'value'</span><span style="color:var(--code-foreground)">]>(</span><span style="color:var(--code-token-string-expression)">'team'</span><span style="color:var(--code-foreground)">);</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidTabs</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Plan"</span><span style="color:var(--code-token-function)"> orientation</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"vertical"</span><span style="color:var(--code-token-function)"> name</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"plan"</span><span style="color:var(--code-token-function)"> options</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{</span><span style="color:var(--code-token-constant)">PLANS</span><span style="color:var(--code-foreground)">} </span><span style="color:var(--code-token-function)">value</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{plan} </span><span style="color:var(--code-token-function)">onChange</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{setPlan} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 160</span><span style="color:var(--code-foreground)"> }} />;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"tabs-vertical.tsx"},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidTabs",table:{props:[{name:"options",type:"ReadonlyArray<{ value: T; label: ReactNode; icon?: ReactNode }>",required:!0,fallback:"",text:"The choices."},{name:"value",type:"T",required:!0,fallback:"",text:"The current value."},{name:"onChange",type:"(value: T) => void",required:!0,fallback:"",text:"Called with the new value."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name."},{name:"orientation",type:"'horizontal' | 'vertical'",required:!1,fallback:"'horizontal'",text:"Side by side, or stacked."},{name:"size",type:"'sm' | 'md' | 'lg' | 'xl'",required:!1,fallback:"",text:"Height of an option. Left out, your own CSS decides."},{name:"name",type:"string",required:!1,fallback:"",text:"Submits the value under this name."},{name:"thickness",type:"number",required:!1,fallback:"1.5",text:"Thickness of the metal, CSS px."},{name:"radius",type:"number",required:!1,fallback:"6",text:"Corner radius, CSS px."},{name:"fill",type:"readonly [number, number, number, number]",required:!1,fallback:"",text:"Fill behind the selected label, RGBA 0..1."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>radiogroup</code>: one stop for Tab, and the arrow keys change the choice.</li>
<li>Dragging is an extra for a pointer. Everything it does, a click or an arrow key does too.</li>
<li>It chooses a value and does not show or hide anything. Render the matching content yourself.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"hold-and-drag",text:"Hold and drag"},{id:"icons-and-sizes",text:"Icons and sizes"},{id:"stacked",text:"Stacked"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Tabs

Pick one of a few. The metal frame pulls itself across, and you can hold it and drag it there yourself.

\`\`\`tsx
import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const VIEWS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const;

export default function Calendar() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  return <LiquidTabs label="Calendar view" options={VIEWS} value={view} onChange={setView} />;
}
\`\`\`

## When to use it

- Two to five choices that should all be in view.
- Switching how the same thing is shown, such as day, week and month.

Not for:

- The main sections of an app. Use a [Tab bar](https://quantumkuba.github.io/liquid-metal-kit/docs/tab-bar.md).
- More than five, or long names. Use a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidTabs } from 'liquid-metal-kit';

<LiquidTabs label="View" value={view} onChange={setView}
  options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} />
\`\`\`

## Motion

The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets. On its way it lifts a little, and sets down when it arrives.

## Hold and drag

Press the frame and hold: it lifts, thickens and the label under it grows. Drag it along and it follows the finger, with its tail stretching behind. Let go and it settles on the nearest choice. Holding another choice for a moment brings the frame over to it first. A quick click still works as ever.

\`\`\`tsx
import { useState } from 'react';
import { LiquidDigits, LiquidTabs } from 'liquid-metal-kit';

const RANGES = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] as const;
const DISTANCE = { day: 8.4, week: 52.1, month: 214, year: 2480 };

// Hold the frame and drag it along: the metal runs from one figure into the next.
export default function Distance() {
  const [range, setRange] = useState<keyof typeof DISTANCE>('week');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <LiquidDigits value={DISTANCE[range]} size={56} />
        <span className="soft">km this {range}</span>
      </div>
      <LiquidTabs label="Range" size="lg" options={RANGES} value={range} onChange={setRange} />
    </div>
  );
}
\`\`\`

## Icons and sizes

An option may have an \`icon\`. \`size\` sets the height of the options; leave it out and your own CSS decides.

\`\`\`tsx
import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const VIEWS = [
  { value: 'list', label: 'List', icon: icon('M3 4h10M3 8h10M3 12h10') },
  { value: 'board', label: 'Board', icon: icon('M3 3h4v10H3zM9 3h4v6H9z') },
  { value: 'chart', label: 'Chart', icon: icon('M3 13V8M8 13V3M13 13V6') },
] as const;

export default function Layout() {
  const [view, setView] = useState<'list' | 'board' | 'chart'>('board');
  return <LiquidTabs label="Layout" size="lg" options={VIEWS} value={view} onChange={setView} />;
}
\`\`\`

## Stacked

\`orientation="vertical"\` stacks the choices, and the frame is dragged up and down. With \`name\` the value is submitted with a form.

\`\`\`tsx
import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const PLANS = [{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'studio', label: 'Studio' }, { value: 'company', label: 'Company' }] as const;

export default function Plan() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]['value']>('team');
  return <LiquidTabs label="Plan" orientation="vertical" name="plan" options={PLANS} value={plan} onChange={setPlan} style={{ width: 160 }} />;
}
\`\`\`

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`options\` (required) | \`ReadonlyArray<{ value: T; label: ReactNode; icon?: ReactNode }>\` |  | The choices. |
| \`value\` (required) | \`T\` |  | The current value. |
| \`onChange\` (required) | \`(value: T) => void\` |  | Called with the new value. |
| \`label\` (required) | \`string\` |  | Accessible name. |
| \`orientation\` | \`'horizontal' \\| 'vertical'\` | \`'horizontal'\` | Side by side, or stacked. |
| \`size\` | \`'sm' \\| 'md' \\| 'lg' \\| 'xl'\` |  | Height of an option. Left out, your own CSS decides. |
| \`name\` | \`string\` |  | Submits the value under this name. |
| \`thickness\` | \`number\` | \`1.5\` | Thickness of the metal, CSS px. |
| \`radius\` | \`number\` | \`6\` | Corner radius, CSS px. |
| \`fill\` | \`readonly [number, number, number, number]\` |  | Fill behind the selected label, RGBA 0..1. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidTabs\` also passes on every other attribute of a \`<div>\`.

## Accessibility

- It is a \`radiogroup\`: one stop for Tab, and the arrow keys change the choice.
- Dragging is an extra for a pointer. Everything it does, a click or an arrow key does too.
- It chooses a value and does not show or hide anything. Render the matching content yourself.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/controls.tsx#L614"};export{o as default};
