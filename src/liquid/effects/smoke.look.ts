/**
 * Gem smoke as a skin: smoke swirling in a cut, polished gem. The swirl follows
 * Paper Shaders' `gemSmoke` (Apache-2.0), repeated so it can fill any size.
 *
 * u_ink: what the gem is made of, then the smoke from thin to dense.
 * u_set: 0 swirl, 1 smoke strength, 2 lift, 3 and 4 cos and sin of its angle,
 * 5 pattern scale, 6 rim glow, 7 how light the gem is.
 */
export const SMOKE_LOOK = `
vec3 lookSmoke(Spot s){
  float deep = 1. - s.edge;
  vec2 u = mat2(u_set[3], u_set[4], -u_set[4], u_set[3])*vec2(s.q.x, -s.q.y)*u_set[5];
  // Slow drift, so repeats never line up.
  u += .35*vec2(snoise(s.q*.45 + vec2(s.t*.05, 3.)), snoise(s.q*.4 - vec2(7., s.t*.06)));
  // The slope bends what lies below it, as the edge of a lens does.
  u += vec2(-s.n.x, s.n.y)*.55;
  u.y += .7*u_set[2]*deep;
  float swirl = u_set[0]*(s.thin ? .65 : mix(.35, .68, deep));
  for (int i = 1; i < 5; i++) {
    float f = float(i);
    u.x += swirl/f*cos(s.t + f*2.9*u.y);
    u.y += swirl/f*cos(s.t + f*1.5*u.x);
  }
  vec2 w = .8*sin(u*1.35);
  float smoke = exp(-mix(2.1, 3., u_set[7])*dot(w, w))*u_set[1];
  if (s.thin) {
    vec3 c = ramp(.4 + .6*smoke);
    // Dark smoke would leave a gap in so thin a line.
    return mix(c, vec3(1.), .6*max(0., .6 - max(c.r, max(c.g, c.b))) + .1);
  }

  // Under dark text a dark gem would only turn grey, so let the smoke fill it.
  if (u_pale > 0.) smoke = mix(max(smoke, 1./float(max(1, u_inks - 1))), smoke, u_set[7]);
  // Light gathers in the rim. In a dark gem it moves along the palette, as a blend with black turns muddy.
  // A light gem is blended: its palette starts dark, which would draw an outline.
  float rim = s.edge*s.edge*s.edge*u_set[6];
  vec3 c = mix(ramp(mix(smoke, max(.8, smoke), rim)), mix(ramp(smoke), ramp(.75 + .25*smoke), rim), u_set[7]);
  c *= 1. - .3*smoothstep(.3, .9, s.n.y)*(1. - u_set[6]);
  // A hairline glint just inside the lit edge, a soft sheen under it, and a fainter answer opposite.
  float lit = max(0., -s.n.y), line = smoothstep(.8, 1.6, s.depth)*smoothstep(3.4, 2.2, s.depth);
  c += (1. - c)*(.9*line*smoothstep(.3, .75, lit) + .3*lit*lit + .35*line*smoothstep(.55, .9, s.n.y));
  return c;
}
`;
