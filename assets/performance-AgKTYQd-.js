const t={slug:"performance",title:"Performance",description:"What the kit costs, and the two settings that lower it.",group:"Look",also:"GPU, speed, frames, battery, WebGL",blocks:[{kind:"html",html:`<h2 id="what-it-does-for-you">What it does for you</h2><ul>
<li>All parts share one WebGL2 context, so a page can hold many of them.</li>
<li>A part that has settled asks for no frames.</li>
<li>Large surfaces, such as waves and page turns, are drawn a little coarser on big screens. What they show is blurred anyway.</li>
</ul>
<h2 id="settings">Settings</h2><p>Call <code>setLiquidConfig</code> once, before or after the parts appear.</p>
`},{kind:"code",raw:`import { setLiquidConfig } from 'liquid-metal-kit';

setLiquidConfig({ maxFlowing: 2 }); // the rest hold still until they are used
setLiquidConfig({ maxDpr: 2 });     // draw a little coarser on very sharp screens`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { setLiquidConfig } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-function)">setLiquidConfig</span><span style="color:var(--code-foreground)">({ maxFlowing</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 2</span><span style="color:var(--code-foreground)"> }); </span><span style="color:var(--code-token-comment)">// the rest hold still until they are used</span></span>
<span class="line"><span style="color:var(--code-token-function)">setLiquidConfig</span><span style="color:var(--code-foreground)">({ maxDpr</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 2</span><span style="color:var(--code-foreground)"> });     </span><span style="color:var(--code-token-comment)">// draw a little coarser on very sharp screens</span></span></code></pre>`,file:""},{kind:"html",html:`<div class="table"><table><thead><tr><th>Setting</th><th>Default</th><th>What it does</th></tr></thead><tbody><tr><td><code>maxFlowing</code></td><td>no limit</td><td>How many parts may flow at once. The others hold still, and still answer to touch.</td></tr><tr><td><code>maxDpr</code></td><td>3</td><td>The sharpest it draws, in device pixels for each CSS pixel.</td></tr></tbody></table></div><h2 id="let-it-rest">Let it rest</h2><p><code>flowing={false}</code> on a <a href="/liquid-metal-kit/docs/ring/">Ring</a> or a <a href="/liquid-metal-kit/docs/mark/">Mark</a>, and <code>active={false}</code> on <a href="/liquid-metal-kit/docs/drops/">Drops</a>, bring the metal to rest over about a second. After that it costs nothing. Tie it to something real, such as a request that is still running.</p>
<h2 id="toasts-on-a-busy-page">Toasts on a busy page</h2><p>A toast bends a picture of the whole page. Where toasts are frequent, pass <code>ripple={false}</code> to <a href="/liquid-metal-kit/docs/toast/">LiquidToaster</a>.</p>
`}],toc:[{id:"what-it-does-for-you",text:"What it does for you"},{id:"settings",text:"Settings"},{id:"let-it-rest",text:"Let it rest"},{id:"toasts-on-a-busy-page",text:"Toasts on a busy page"}],markdown:`# Performance

What the kit costs, and the two settings that lower it.

## What it does for you

- All parts share one WebGL2 context, so a page can hold many of them.
- A part that has settled asks for no frames.
- Large surfaces, such as waves and page turns, are drawn a little coarser on big screens. What they show is blurred anyway.

## Settings

Call \`setLiquidConfig\` once, before or after the parts appear.

\`\`\`tsx
import { setLiquidConfig } from 'liquid-metal-kit';

setLiquidConfig({ maxFlowing: 2 }); // the rest hold still until they are used
setLiquidConfig({ maxDpr: 2 });     // draw a little coarser on very sharp screens
\`\`\`

| Setting | Default | What it does |
| --- | --- | --- |
| \`maxFlowing\` | no limit | How many parts may flow at once. The others hold still, and still answer to touch. |
| \`maxDpr\` | 3 | The sharpest it draws, in device pixels for each CSS pixel. |

## Let it rest

\`flowing={false}\` on a [Ring](https://quantumkuba.github.io/liquid-metal-kit/docs/ring.md) or a [Mark](https://quantumkuba.github.io/liquid-metal-kit/docs/mark.md), and \`active={false}\` on [Drops](https://quantumkuba.github.io/liquid-metal-kit/docs/drops.md), bring the metal to rest over about a second. After that it costs nothing. Tie it to something real, such as a request that is still running.

## Toasts on a busy page

A toast bends a picture of the whole page. Where toasts are frequent, pass \`ripple={false}\` to [LiquidToaster](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md).
`};export{t as default};
