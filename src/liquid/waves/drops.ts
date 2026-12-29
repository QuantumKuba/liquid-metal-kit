import type { WaveKind } from './core';

/**
 * Mercury condenses on the view in beads. They grow and run together, and each
 * opens in the middle onto the next view, until only webs and islands of metal
 * are left, which shrink to nothing.
 */
export const drops: WaveKind = {
  name: 'drops',
  duration: 2600,
  from: 'press',
  whole: true,
  // Steady: the pools keep their own time, the front only leads the rim and the tint.
  front: (k) => Math.min(1, k * 1.2),
  glsl: `
// How deep the metal is before a pool opens. Its rim is about this wide.
float skin(){ return clamp(u_metal*1.25, 5.*u_unit, 60.*u_unit); }

// One smooth field for all pools: 0 at their outer edge, rising inwards.
// Metal is where it lies in 0..skin, the next view shows where it is higher.
// pull: towards the middle of the pools here. slope: uphill.
// Seam, lens and metal ask for the same place one after the other, and it is most of the work here, so the last answer is kept.
vec2 g_at = vec2(-1e5), g_pull, g_slope;
float g_field;
float pools(vec2 p, out vec2 pull, out vec2 slope){
  if (p == g_at) { pull = g_pull; slope = g_slope; return g_field; }
  g_at = p;
  float C = 158.*u_unit, T = skin();
  float way = max(u_reach - u_width*3., 1.), here = u_k - .25*clamp((ahead0(p) + u_front)/way, 0., 1.);
  // Late metal blends wider, so that the last islands draw in round instead of keeping spikes.
  float wide = smoothstep(.36, .66, here), K = C*(.065 + .17*wide);
  // Bent space hides the grid.
  p += C*.17*snoise(p/(C*2.3) + vec2(u_time*.05, 3.7));
  vec2 g = floor(p/C);
  float sum = 1e-9;
  pull = slope = vec2(0.);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 id = g + vec2(i, j), r = hash2(id + 17.3), v = hash2(id*1.7 + 71.9);
    vec2 c = (id + .5 + (r - .5)*.8)*C;
    float far = clamp((ahead0(c) + u_front)/way, 0., 1.);
    float age = (u_k + .03 - .26*far - .06*v.y)/.72;
    // Big and small pools: they differ in pace and in final size.
    float size = v.x*v.x;
    float R = mix(-.17, .13 + .24*size, smoothstep(0., .3, age))*C + (C*(.72 + .28*size) + T)*pow(max(age - .16, 0.)/.84, 1.35);
    // Cells fade out before they leave the 3x3 block, or their borders would show as creases.
    vec2 o = smoothstep(1.5, 1.05, abs(p/C - id - .5));
    float kept = o.x*o.y;
    vec2 d = c - p;
    float l = sqrt(dot(d, d) + C*C*.006), w = kept*exp((R + C*.077 - l)/K);
    sum += w; slope += w*d/l; pull += w*d*(1. - smoothstep(.25, .8, age));
    // A small bead beside each pool, which is soon swallowed.
    vec2 q = c + (vec2(v.y, r.x) - .5)*C*1.1 - p;
    float s = mix(-.17, .03 + .11*r.y, smoothstep(.05, .3, age + .12*(r.y - .5)))*C;
    l = sqrt(dot(q, q) + C*C*.001); w = kept*exp((s + C*.032 - l)/K);
    sum += w; slope += w*q/l;
  }
  pull /= sum; slope /= sum;
  // A wider blend also lifts the field where many pools meet. Take that back, or the islands would be gone at once.
  g_pull = pull; g_slope = slope; g_field = K*log(sum) - C*.27*wide;
  return g_field;
}
float seam(vec2 p){ vec2 a, b; return skin()*.5 - pools(p, a, b); }
float metal(vec2 p){
  vec2 a, b;
  float T = skin(), f = pools(p, a, b);
  // Steep at both edges, rounded between. It drops fast inside a pool, so that no shadow outlives its metal.
  return f*(1. - f/T)*1.6 - 3.*max(f - T - 2., 0.);
}
vec3 lens(vec2 p){
  vec2 pull, slope;
  float T = skin(), f = pools(p, pull, slope), W = 30.*u_unit;
  float in_ = max(f - T, 0.), out_ = max(-f, 0.), open = smoothstep(0., T, f);
  float edge = open*exp(-in_/W);
  vec2 move = pull*.2*open + slope*(edge*34. - (1. - open)*exp(-out_/(W*.45))*16.)*u_unit;
  return vec3(move, 7.*u_unit*edge*edge);
}`,
};
