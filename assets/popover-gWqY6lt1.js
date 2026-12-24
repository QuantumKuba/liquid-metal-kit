const o={slug:"popover",title:"Popover",description:"A small surface that grows out of its button, for a few words or a field.",component:"LiquidPopover",group:"Surfaces",also:"tooltip, flyout, hover card, dropdown",blocks:[{kind:"preview",name:"popover",raw:`import { LiquidButton, LiquidPopover } from 'liquid-metal-kit';

export default function Invite() {
  return (
    <LiquidPopover trigger="Invite" label="Invite people">
      {(close) => (
        <>
          <strong>Invite people</strong>
          <p>Anyone with the link can read along.</p>
          <LiquidButton onClick={close} style={{ marginTop: 14 }}>Copy link</LiquidButton>
        </>
      )}
    </LiquidPopover>
  );
}`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidButton</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidPopover } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-token-keyword)">export</span><span style="color:var(--code-token-keyword)"> default</span><span style="color:var(--code-token-keyword)"> function</span><span style="color:var(--code-token-function)"> Invite</span><span style="color:var(--code-foreground)">() {</span></span>
<span class="line"><span style="color:var(--code-token-keyword)">  return</span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;</span><span style="color:var(--code-token-constant)">LiquidPopover</span><span style="color:var(--code-token-function)"> trigger</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Invite"</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Invite people"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">      {(close) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> (</span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">strong</span><span style="color:var(--code-foreground)">>Invite people&#x3C;/</span><span style="color:var(--code-token-string-expression)">strong</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">>Anyone with the link can read along.&#x3C;/</span><span style="color:var(--code-token-string-expression)">p</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">          &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{close} </span><span style="color:var(--code-token-function)">style</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{{ marginTop</span><span style="color:var(--code-token-keyword)">:</span><span style="color:var(--code-token-constant)"> 14</span><span style="color:var(--code-foreground)"> }}>Copy link&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">        &#x3C;/></span></span>
<span class="line"><span style="color:var(--code-foreground)">      )}</span></span>
<span class="line"><span style="color:var(--code-foreground)">    &#x3C;/</span><span style="color:var(--code-token-constant)">LiquidPopover</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  );</span></span>
<span class="line"><span style="color:var(--code-foreground)">}</span></span></code></pre>`,file:"popover.tsx"},{kind:"use",yes:["A short form, such as a note or an invite.","Details about the thing it opens from."],no:['A list of actions. Use a <a href="/liquid-metal-kit/docs/menu/">Menu</a>.','A decision that has to be made now. Use a <a href="/liquid-metal-kit/docs/dialog/">Dialog</a>.']},{kind:"html",html:'<h2 id="install">Install</h2>'},{kind:"install"},{kind:"html",html:'<h2 id="usage">Usage</h2>'},{kind:"code",raw:`import { LiquidPopover, LiquidButton } from 'liquid-metal-kit';

<LiquidPopover trigger="Add a note" label="Add a note">
  {(close) => <LiquidButton onClick={close}>Save note</LiquidButton>}
</LiquidPopover>`,html:`<pre class="shiki kit"><code><span class="line"><span style="color:var(--code-token-keyword)">import</span><span style="color:var(--code-foreground)"> { LiquidPopover</span><span style="color:var(--code-token-punctuation)">,</span><span style="color:var(--code-foreground)"> LiquidButton } </span><span style="color:var(--code-token-keyword)">from</span><span style="color:var(--code-token-string-expression)"> 'liquid-metal-kit'</span><span style="color:var(--code-foreground)">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;</span><span style="color:var(--code-token-constant)">LiquidPopover</span><span style="color:var(--code-token-function)"> trigger</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Add a note"</span><span style="color:var(--code-token-function)"> label</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-token-string-expression)">"Add a note"</span><span style="color:var(--code-foreground)">></span></span>
<span class="line"><span style="color:var(--code-foreground)">  {(close) </span><span style="color:var(--code-token-keyword)">=></span><span style="color:var(--code-foreground)"> &#x3C;</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-token-function)"> onClick</span><span style="color:var(--code-token-keyword)">=</span><span style="color:var(--code-foreground)">{close}>Save note&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidButton</span><span style="color:var(--code-foreground)">>}</span></span>
<span class="line"><span style="color:var(--code-foreground)">&#x3C;/</span><span style="color:var(--code-token-constant)">LiquidPopover</span><span style="color:var(--code-foreground)">></span></span></code></pre>`,file:"popover.tsx"},{kind:"html",html:`<h2 id="motion">Motion</h2><p>A drop leaves the button and swells into the panel. The neck between them holds until the panel is almost there, then snaps.</p>
<h2 id="closing-it">Closing it</h2><p>Pass a function as the child and it receives <code>close</code>. A press outside and Escape close it too.</p>
`},{kind:"html",html:'<h2 id="props">Props</h2>'},{kind:"props",of:"LiquidPopover",table:{props:[{name:"trigger",type:"ReactNode",required:!0,fallback:"",text:"Label of the button that opens it."},{name:"label",type:"string",required:!0,fallback:"",text:"Accessible name of the panel."},{name:"children",type:"ReactNode | ((close: () => void) => ReactNode)",required:!0,fallback:"",text:"Contents, or a function given `close`."},{name:"side",type:"'bottom' | 'top'",required:!1,fallback:"'bottom'",text:"Which side it opens on, or comes from."},{name:"align",type:"'start' | 'center' | 'end'",required:!1,fallback:"'center'",text:"How it lines up with that side."},{name:"button",type:"Omit<LiquidButtonProps, 'children' | 'onClick'>",required:!1,fallback:"",text:"Props for the button that opens it."},{name:"material",type:"'silver' | 'graphite' | 'chromatic' | 'gold' | LiquidMaterial",required:!1,fallback:"",text:"A metal of its own, in place of the one from the surrounding `LiquidTheme`."},{name:"style",type:"CSSProperties",required:!1,fallback:"",text:"Style of the outer element."}],rest:null}},{kind:"html",html:`<h2 id="accessibility">Accessibility</h2><ul>
<li>It is a <code>dialog</code> named by <code>label</code>.</li>
<li>Focus moves into it, Tab stays inside, and closing puts focus back on the button.</li>
<li>Put <code>data-autofocus</code> on what should get focus first.</li>
</ul>
`}],toc:[{id:"when-to-use-it",text:"When to use it"},{id:"install",text:"Install"},{id:"usage",text:"Usage"},{id:"motion",text:"Motion"},{id:"closing-it",text:"Closing it"},{id:"props",text:"Props"},{id:"accessibility",text:"Accessibility"}],markdown:`# Popover

A small surface that grows out of its button, for a few words or a field.

\`\`\`tsx
import { LiquidButton, LiquidPopover } from 'liquid-metal-kit';

export default function Invite() {
  return (
    <LiquidPopover trigger="Invite" label="Invite people">
      {(close) => (
        <>
          <strong>Invite people</strong>
          <p>Anyone with the link can read along.</p>
          <LiquidButton onClick={close} style={{ marginTop: 14 }}>Copy link</LiquidButton>
        </>
      )}
    </LiquidPopover>
  );
}
\`\`\`

## When to use it

- A short form, such as a note or an invite.
- Details about the thing it opens from.

Not for:

- A list of actions. Use a [Menu](https://quantumkuba.github.io/liquid-metal-kit/docs/menu.md).
- A decision that has to be made now. Use a [Dialog](https://quantumkuba.github.io/liquid-metal-kit/docs/dialog.md).

## Install

\`\`\`bash
npm install liquid-metal-kit
\`\`\`

## Usage

\`\`\`tsx
import { LiquidPopover, LiquidButton } from 'liquid-metal-kit';

<LiquidPopover trigger="Add a note" label="Add a note">
  {(close) => <LiquidButton onClick={close}>Save note</LiquidButton>}
</LiquidPopover>
\`\`\`

## Motion

A drop leaves the button and swells into the panel. The neck between them holds until the panel is almost there, then snaps.

## Closing it

Pass a function as the child and it receives \`close\`. A press outside and Escape close it too.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| \`trigger\` (required) | \`ReactNode\` |  | Label of the button that opens it. |
| \`label\` (required) | \`string\` |  | Accessible name of the panel. |
| \`children\` (required) | \`ReactNode \\| ((close: () => void) => ReactNode)\` |  | Contents, or a function given \`close\`. |
| \`side\` | \`'bottom' \\| 'top'\` | \`'bottom'\` | Which side it opens on, or comes from. |
| \`align\` | \`'start' \\| 'center' \\| 'end'\` | \`'center'\` | How it lines up with that side. |
| \`button\` | \`Omit<LiquidButtonProps, 'children' \\| 'onClick'>\` |  | Props for the button that opens it. |
| \`material\` | \`'silver' \\| 'graphite' \\| 'chromatic' \\| 'gold' \\| LiquidMaterial\` |  | A metal of its own, in place of the one from the surrounding \`LiquidTheme\`. |
| \`style\` | \`CSSProperties\` |  | Style of the outer element. |

## Accessibility

- It is a \`dialog\` named by \`label\`.
- Focus moves into it, Tab stays inside, and closing puts focus back on the button.
- Put \`data-autofocus\` on what should get focus first.
`,source:"https://github.com/QuantumKuba/liquid-metal-kit/blob/main/src/liquid/overlays.tsx#L163"};export{o as default};
