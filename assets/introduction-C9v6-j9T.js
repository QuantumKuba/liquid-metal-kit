const e={slug:"introduction",title:"Introduction",description:"React components whose surfaces are liquid metal. They merge, stretch, pinch off and come to rest.",group:"Get started",also:"start, overview, about, browser support",blocks:[{kind:"html",html:`<p>Every part in this kit is a small body of metal with weight. Press a button and it sinks. Drag it and it stretches after you. Open a menu and a drop leaves the button, swells into a panel, and the neck between them snaps.</p>
`},{kind:"widget",name:"cards"},{kind:"html",html:`<h2 id="how-it-works">How it works</h2><p>The kit draws with WebGL2. All parts share one drawing context, however many you put on a page, and a part that has come to rest asks for no frames at all. Under each surface is ordinary HTML: a real button, a real input, a real dialog. That is what a keyboard and a screen reader meet.</p>
<p>There is no stylesheet to import and no provider to set up. React is the only thing it needs.</p>
<h2 id="browser-support">Browser support</h2><p>It works in browsers with WebGL2, which current versions of Chrome, Edge, Firefox and Safari have. Where WebGL2 is missing, each part draws still metal in CSS and keeps working. With reduced motion switched on, the metal holds still.</p>
<p>It is developed and checked in Chrome. If something looks off in Safari or Firefox, please <a href="https://github.com/QuantumKuba/liquid-metal-kit/issues" target="_blank" rel="noreferrer">open an issue</a>.</p>
<h2 id="one-rule-worth-keeping">One rule worth keeping</h2><p>Metal draws the eye, so spend it once. Give each view one solid button and let the rest be outlines. Let metal flow while something is happening, and let it rest when nothing is.</p>
`}],toc:[{id:"how-it-works",text:"How it works"},{id:"browser-support",text:"Browser support"},{id:"one-rule-worth-keeping",text:"One rule worth keeping"}],markdown:`# Introduction

React components whose surfaces are liquid metal. They merge, stretch, pinch off and come to rest.

Every part in this kit is a small body of metal with weight. Press a button and it sinks. Drag it and it stretches after you. Open a menu and a drop leaves the button, swells into a panel, and the neck between them snaps.

## How it works

The kit draws with WebGL2. All parts share one drawing context, however many you put on a page, and a part that has come to rest asks for no frames at all. Under each surface is ordinary HTML: a real button, a real input, a real dialog. That is what a keyboard and a screen reader meet.

There is no stylesheet to import and no provider to set up. React is the only thing it needs.

## Browser support

It works in browsers with WebGL2, which current versions of Chrome, Edge, Firefox and Safari have. Where WebGL2 is missing, each part draws still metal in CSS and keeps working. With reduced motion switched on, the metal holds still.

It is developed and checked in Chrome. If something looks off in Safari or Firefox, please [open an issue](https://github.com/QuantumKuba/liquid-metal-kit/issues).

## One rule worth keeping

Metal draws the eye, so spend it once. Give each view one solid button and let the rest be outlines. Let metal flow while something is happening, and let it rest when nothing is.
`};export{e as default};
