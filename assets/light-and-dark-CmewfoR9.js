const e={slug:"light-and-dark",title:"Light and dark",description:"Panels and text follow five CSS variables. The kit starts out dark.",group:"Look",also:"dark mode, light mode, theme, colour scheme, color scheme",blocks:[{kind:"html",html:`<h2 id="the-variables">The variables</h2><p>The metal needs no theme. Panels, text and lines do, and they start out dark. Every part carries the class <code>lm</code>, so set the variables there.</p>
`},{kind:"code",raw:`.lm {
  --liquid-panel: #fbfbfc; /* must be a hex colour */
  --liquid-ink: #15181a;
  --liquid-soft: #565d63;
  --liquid-line: #0000001c;
  --liquid-danger: #b3261e;
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-function)">.lm</span><span style="color:var(--code-foreground)"> {</span></span>
<span class="line"><span style="color:var(--code-foreground)">  --liquid-panel</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> #fbfbfc</span><span style="color:var(--code-foreground)">; </span><span style="color:var(--code-token-comment)">/* must be a hex colour */</span></span>
<span class="line"><span style="color:var(--code-foreground)">  --liquid-ink</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> #15181a</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-foreground)">  --liquid-soft</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> #565d63</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-foreground)">  --liquid-line</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> #0000001c</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-foreground)">  --liquid-danger</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> #b3261e</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:""},{kind:"html",html:`<div class="table"><table><thead><tr><th>Variable</th><th>Colours</th></tr></thead><tbody><tr><td><code>--liquid-panel</code></td><td>Menus, dialogs, fields and toasts</td></tr><tr><td><code>--liquid-ink</code></td><td>Text and icons</td></tr><tr><td><code>--liquid-soft</code></td><td>Secondary text and placeholders</td></tr><tr><td><code>--liquid-line</code></td><td>Hairlines between rows</td></tr><tr><td><code>--liquid-danger</code></td><td>Errors and dangerous menu rows</td></tr></tbody></table></div><p>The panel is drawn in WebGL, so <code>--liquid-panel</code> has to be a hex colour. The others can be any CSS colour.</p>
<h2 id="switching">Switching</h2><p>Put the light values behind whatever your app uses to switch, such as a class or an attribute on <code>html</code>. Metal that is on screen picks the change up by itself. This site does it with <code>data-light</code>. Try the button at the top of the page.</p>
`},{kind:"code",raw:"[data-light] .lm { --liquid-panel: #fbfbfc; --liquid-ink: #15181a; }",html:'<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-foreground)">[</span><span style="color:var(--code-token-function)">data-light</span><span style="color:var(--code-foreground)">] </span><span style="color:var(--code-token-function)">.lm</span><span style="color:var(--code-foreground)"> { --liquid-panel</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> #fbfbfc</span><span style="color:var(--code-foreground)">; --liquid-ink</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> #15181a</span><span style="color:var(--code-foreground)">; }</span></span></code></pre>',file:""}],toc:[{id:"the-variables",text:"The variables"},{id:"switching",text:"Switching"}],markdown:`# Light and dark

Panels and text follow five CSS variables. The kit starts out dark.

## The variables

The metal needs no theme. Panels, text and lines do, and they start out dark. Every part carries the class \`lm\`, so set the variables there.

\`\`\`css
.lm {
  --liquid-panel: #fbfbfc; /* must be a hex colour */
  --liquid-ink: #15181a;
  --liquid-soft: #565d63;
  --liquid-line: #0000001c;
  --liquid-danger: #b3261e;
}
\`\`\`

| Variable | Colours |
| --- | --- |
| \`--liquid-panel\` | Menus, dialogs, fields and toasts |
| \`--liquid-ink\` | Text and icons |
| \`--liquid-soft\` | Secondary text and placeholders |
| \`--liquid-line\` | Hairlines between rows |
| \`--liquid-danger\` | Errors and dangerous menu rows |

The panel is drawn in WebGL, so \`--liquid-panel\` has to be a hex colour. The others can be any CSS colour.

## Switching

Put the light values behind whatever your app uses to switch, such as a class or an attribute on \`html\`. Metal that is on screen picks the change up by itself. This site does it with \`data-light\`. Try the button at the top of the page.

\`\`\`css
[data-light] .lm { --liquid-panel: #fbfbfc; --liquid-ink: #15181a; }
\`\`\`
`};export{e as default};
