const o={slug:"accordion",title:"Accordion",description:"Rows in one body of metal. The one you open pulls away from its neighbours.",component:"LiquidAccordion",group:"Moving around",also:"collapse, disclosure, expand, FAQ, details",blocks:[{kind:"preview",name:"accordion",raw:`import { LiquidAccordion } from 'liquid-metal-kit';

export default function Questions() {
  return (
    <LiquidAccordion style={{ width: 'min(480px, 100%)' }} items={[
      { title: 'When does it arrive?', content: 'Two to four working days after you order.' },
      { title: 'Can I send it back?', content: 'Yes, for 30 days, in the box it came in.' },
      { title: 'Where do you ship?', content: 'Anywhere in the European Union.' },
    ]} />
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidAccordion } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Questions</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidAccordion</span><span style="color:var(--code-token-function)"> style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ width</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'min(480px, 100%)'</span><span style="color:var(--code-foreground)"> }} </span><span style="color:var(--code-token-function)">items</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { title</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'When does it arrive?'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> content</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Two to four working days after you order.'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { title</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Can I send it back?'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> content</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Yes, for 30 days, in the box it came in.'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">      { title</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Where do you ship?'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> content</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Anywhere in the European Union.'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">    ]} /></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"accordion.tsx",tall:!0},{kind:"use",yes:["Questions and answers.","Details that only some people need."],no:["Text everyone should read. Show it.","Steps that go in order."]},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidAccordion } from 'liquid-metal-kit';

<LiquidAccordion defaultOpen={[0]} items={[
  { title: 'What gets saved', content: 'Everything on the page.' },
  { title: 'Who can see it', content: 'Only you.' },
]} />`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidAccordion } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidAccordion</span><span style="color:var(--code-token-function)"> defaultOpen</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span><span style="color:var(--code-token-constant)">0</span><span style="color:var(--code-foreground)">]} </span><span style="color:var(--code-token-function)">items</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{[</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { title</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'What gets saved'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> content</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Everything on the page.'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">  { title</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Who can see it'</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> content</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-string-expression)"> 'Only you.'</span><span style="color:var(--code-foreground)"> }</span><span style="color:var(--code-token-punctuation)">,</span></span>
<span class="line"><span style="color:var(--code-foreground)">]} /></span></span></code></pre>`,file:"accordion.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>Opening a row makes it part from the rows around it. The metal between them stretches into sticky necks, which let go one after the other. Closing it lets them flow back together.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidAccordion",table:{props:[{name:"items",type:"ReadonlyArray<{ title: ReactNode; content: ReactNode; disabled?: boolean }>",required:!0,fallback:"",text:"Up to 12 items share one body of metal."},{name:"multiple",type:"boolean",required:!1,fallback:"false",text:"Several may be open at once."},{name:"defaultOpen",type:"readonly number[]",required:!1,fallback:"[]",text:"Rows that start open, counted from 0."},{name:"radius",type:"number",required:!1,fallback:"14",text:"Corner radius, CSS px."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."}],rest:"div"}},{kind:"html",html:`<p>One body of metal holds up to 12 items. For more, use several accordions.</p>
<h2 id="accessibility">Accessibility</h2><ul>
<li>Each title is a button inside a heading, and says whether it is open.</li>
<li>What is closed cannot be reached with Tab.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Accordion

Rows in one body of metal. The one you open pulls away from its neighbours.

\`\`\`tsx
import { LiquidAccordion } from 'liquid-metal-kit';

export default function Questions() {
  return (
    <LiquidAccordion style={{ width: 'min(480px, 100%)' }} items={[
      { title: 'When does it arrive?', content: 'Two to four working days after you order.' },
      { title: 'Can I send it back?', content: 'Yes, for 30 days, in the box it came in.' },
      { title: 'Where do you ship?', content: 'Anywhere in the European Union.' },
    ]} />
  );
}
\`\`\`

## When to use it

- Questions and answers.
- Details that only some people need.

Not for:

- Text everyone should read. Show it.
- Steps that go in order.

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidAccordion } from 'liquid-metal-kit';

<LiquidAccordion defaultOpen={[0]} items={[
  { title: 'What gets saved', content: 'Everything on the page.' },
  { title: 'Who can see it', content: 'Only you.' },
]} />
\`\`\`

## Motion

Opening a row makes it part from the rows around it. The metal between them stretches into sticky necks, which let go one after the other. Closing it lets them flow back together.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`items\` (required) | \`ReadonlyArray<{ title: ReactNode; content: ReactNode; disabled?: boolean }>\` |  | Up to 12 items share one body of metal. |
| \`multiple\` | \`boolean\` | \`false\` | Several may be open at once. |
| \`defaultOpen\` | \`readonly number[]\` | \`[]\` | Rows that start open, counted from 0. |
| \`radius\` | \`number\` | \`14\` | Corner radius, CSS px. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |

\`LiquidAccordion\` also passes on every other attribute of a \`<div>\`.

One body of metal holds up to 12 items. For more, use several accordions.

## Accessibility

- Each title is a button inside a heading, and says whether it is open.
- What is closed cannot be reached with Tab.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/overlays.tsx#L456"};export{o as default};
