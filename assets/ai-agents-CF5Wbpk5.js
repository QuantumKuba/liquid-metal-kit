const e={slug:"ai-agents",title:"For AI agents",description:"One skill file tells a coding agent which part to use when, every prop, and the mistakes to avoid.",group:"Get started",also:"skill, Claude, Cursor, Codex, LLM, llms.txt, MCP",blocks:[{kind:"html",html:`<h2 id="add-the-skill">Add the skill</h2><p>Run this in your project. It works with Claude Code, Codex, Cursor, OpenCode and other agents that read skills.</p>
`},{kind:"code",raw:"npx skills add QuantumKuba/liquid-metal-kit",html:'<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-function)">npx</span><span style="color:var(--code-token-string)"> skills</span><span style="color:var(--code-token-string)"> add</span><span style="color:var(--code-token-string)"> QuantumKuba/liquid-metal-kit</span></span></code></pre>',file:""},{kind:"html",html:`<p>After that, ask for what you want. The agent finds the skill by itself when liquid metal comes up.</p>
<h2 id="or-send-a-link">Or send a link</h2><p>Any agent that can read a web page can use the same file. Paste this and finish the sentence.</p>
`},{kind:"code",raw:"Read https://quantumkuba.github.io/liquid-metal-kit/SKILL.md, then use Liquid metal kit to",html:'<pre class="shiki kit"><code><span class="line"><span>Read https://quantumkuba.github.io/liquid-metal-kit/SKILL.md, then use Liquid metal kit to</span></span></code></pre>',file:""},{kind:"html",html:`<h2 id="pages-as-markdown">Pages as Markdown</h2><p>Every page here is also plain Markdown. Add <code>.md</code> to its address, or press Copy page at the top. <a href="https://quantumkuba.github.io/liquid-metal-kit/llms.txt" target="_blank" rel="noreferrer">llms.txt</a> lists them all.</p>
<h2 id="what-the-skill-covers">What the skill covers</h2><ul>
<li>The rules, such as returning the promise and giving effects a height.</li>
<li>A table of which part suits which need.</li>
<li>An example and the props of every part. The examples are type-checked against the source, so they compile.</li>
</ul>
<p><a href="https://github.com/QuantumKuba/liquid-metal-kit/blob/main/skills/liquid-metal-kit/SKILL.md" target="_blank" rel="noreferrer">Read the skill on GitHub</a>.</p>
`}],toc:[{id:"add-the-skill",text:"Add the skill"},{id:"or-send-a-link",text:"Or send a link"},{id:"pages-as-markdown",text:"Pages as Markdown"},{id:"what-the-skill-covers",text:"What the skill covers"}],markdown:`# For AI agents

One skill file tells a coding agent which part to use when, every prop, and the mistakes to avoid.

## Add the skill

Run this in your project. It works with Claude Code, Codex, Cursor, OpenCode and other agents that read skills.

\`\`\`bash
npx skills add QuantumKuba/liquid-metal-kit
\`\`\`

After that, ask for what you want. The agent finds the skill by itself when liquid metal comes up.

## Or send a link

Any agent that can read a web page can use the same file. Paste this and finish the sentence.

\`\`\`text
Read https://quantumkuba.github.io/liquid-metal-kit/SKILL.md, then use Liquid metal kit to
\`\`\`

## Pages as Markdown

Every page here is also plain Markdown. Add \`.md\` to its address, or press Copy page at the top. [llms.txt](https://quantumkuba.github.io/liquid-metal-kit/llms.txt) lists them all.

## What the skill covers

- The rules, such as returning the promise and giving effects a height.
- A table of which part suits which need.
- An example and the props of every part. The examples are type-checked against the source, so they compile.

[Read the skill on GitHub](https://github.com/QuantumKuba/liquid-metal-kit/blob/main/skills/liquid-metal-kit/SKILL.md).
`};export{e as default};
