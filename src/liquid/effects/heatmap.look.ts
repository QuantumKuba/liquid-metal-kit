/** u_set: contour, angle (radians), noise, innerGlow, outerGlow. u_ink[0] is the cold background. */
export const HEATMAP_LOOK = `
vec3 lookHeatmap(Spot s){
  float contour = u_set[0], grain = u_set[2], inner = u_set[3], outer = u_set[4];
  vec2 up = vec2(sin(u_set[1]), -cos(u_set[1]));
  // Heat never climbs in straight lines: a slow draught bends the bands.
  float draught = snoise(s.q*.55 + vec2(3.1, 0.) - up*s.t*.05);
  float climb = dot(s.q, up)*.5 + dot(s.q, vec2(-up.y, up.x))*.12 + draught*.3 - s.t*.13;
  float f = fract(climb);
  // Each band has a hot front and a long cooling tail.
  float band = smoothstep(0., .72, f)*(1. - smoothstep(.74, 1., f));
  float heat;
  if (s.thin) {
    // No body to warm: let the heat run along the rim, and never let it go cold.
    heat = .4 + .28*band + .28*(.5 + .5*snoise(s.q*.9 - up*s.t*.16)) + .15*contour;
  } else {
    float pool = .5 + .5*snoise(s.q*.8 - up*s.t*.11 + draught*.35);
    heat = (.12 + 1.05*band*(.45 + .55*pool) + .22*pool)*(.35 + 1.1*inner);
    // The outline holds its heat while the bands pass, and leaks some of it inwards.
    float rim = s.edge*s.edge;
    heat += contour*(.55*rim*rim + .5*exp(-s.depth*.55)) + outer*.22*rim;
    // Slopes facing the light run hotter, those facing away cool off: that keeps the volume.
    heat -= .2*s.n.y;
    // Ease into the top, or hot parts flood to one flat colour.
    heat = heat < .6 ? heat : .6 + .4*(1. - exp(-(heat - .6)*3.4));
  }
  // Dark text sits on pale parts, so they stay clear of the cold end and of black ink.
  heat = mix(heat, .3 + .65*heat, min(1., u_pale*2.));
  heat += (.01 + (s.thin ? .08 : .22)*grain)*(fract(sin(dot(floor(s.p*2.), vec2(12.9898, 78.233)))*43758.5453) - .5);
  vec3 c = ramp(heat);
  float luma = dot(c, vec3(.2126, .7152, .0722));
  c += .7*u_pale*(1. - luma)*(1. - luma);
  // Some palettes pass through near black. A rim glows there instead of breaking up.
  if (s.thin) c = mix(ramp(1.), c, smoothstep(.03, .3, luma));
  else c += .16*max(0., -s.n.y)*max(0., -s.n.y) - c*.25*max(0., s.n.y);
  return c;
}
`;
