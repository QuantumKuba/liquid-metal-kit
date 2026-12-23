import type { WaveKind } from './core';

/** A drop lands, bursts into a crown of beaded spikes and opens into a ring with the next view inside. */
export const crown: WaveKind = {
  name: 'crown',
  duration: 1900,
  from: 'press',
  // Close to even, so the crown has time to open, throw its beads and close again on the way out.
  front: (k) => 1 - (1 - k) ** 1.12,
  glsl: `
const float SPIKES = 16.;
float seam(vec2 p){ return ahead0(p); }
// Height of a round thing of radius r at distance d. The crest is rounded, the slope at the edge about 1.
float dome(float r, float d2){ float e = .3*r; return r*1.044 - sqrt(d2 + e*e); }
float join(float a, float b, float k){ return -smin(-a, -b, k); }
// 0..1 from the burst until the front has passed the farthest corner.
float trip(){ return u_front/max(u_reach - 3.*u_width, 1.); }

// The spike in one cell, x px to its side and s px ahead of the ring, with its bead.
float spike(float x, float s, float T, vec2 h, float t){
  t += (h.y - .5)*.1;
  float open = 1. - pow(1. - clamp(u_front/(1.5*u_width), 0., 1.), 2.);
  float L = u_width*(.8 + .4*h.y)*open;
  float back = smoothstep(.3, .62, t), fly = smoothstep(.22, .55, t), fall = smoothstep(.5, .92, t);
  float A = L*(1. - .62*back);
  // Thick from the first moment, so the rim swells into soft lobes before they stretch.
  float fat = T*sqrt(open);
  float w = fat*mix(.62, .2, clamp(s/max(A, 1.), 0., 1.));
  float y = s - clamp(s, 0., A);
  float m = dome(w, x*x + y*y);
  float B = L*(1. + .4*fly)*(1. - fall), r = fat*(.52 + .2*h.x)*(1. - .6*fall);
  y = s - B;
  return join(m, dome(r, x*x + y*y), T*.45);
}
float metal(vec2 p){
  float T = max(u_metal, .5), f = u_front/u_width, t = trip();
  bool round_ = ring();
  vec2 d = p - u_at;
  float far = length(d);
  // Before the burst the ring has no radius yet: that is the bead.
  // Its middle sinks as a soft dimple first, without a point at the bottom.
  float dip = .8*clamp(u_front, 0., T);
  float s = round_ ? sqrt(far*far + dip*dip) - max(u_front, 0.) : ahead0(p);
  float thick = T*mix(1., .8, smoothstep(.4, 1., t));
  if (round_) thick *= smoothstep(-1.6, -.3, f)*mix(2.2, 1., smoothstep(-.1, 1.1, f));
  float m = thick < .5 ? -9. : dome(thick, s*s);
  if (u_front > 0. && s > -thick && s < u_width*2.) {
    float cell = round_ ? 6.28318*far/SPIKES : 112.*u_unit;
    float u = round_ ? (atan(d.y, d.x)/6.28318 + .5)*SPIKES : dot(d, vec2(-u_axis.y, u_axis.x))/cell;
    // Spikes melt into the outer side of the ring only, so its inside stays round.
    float i = floor(u), k = max(clamp(cell*.3, T*.4, T*1.6)*smoothstep(-thick, thick*.4, s), .01);
    for (int j = 0; j < 2; j++) {
      float c = i + float(j);
      vec2 h = hash2(vec2(round_ ? mod(c, SPIKES) : c, 3.7));
      m = join(m, spike((u - c - (h.x - .5)*.34)*cell, s, T, h, t), k);
    }
  }
  // The last bead, thrown up at the centre once the ring is well away.
  if (round_) {
    float b = clamp((u_k - .4)/.36, 0., 1.), up = b < .62 ? sin(b/.62*3.14159) : .45*sin((b - .62)/.38*3.14159);
    float r = T*.95*sqrt(max(up, 0.));
    if (r > .5) m = max(m, dome(r, far*far));
  }
  return m;
}
vec3 lens(vec2 p){
  float u = ahead0(p)/u_width;
  float push = bell(u/.8)*30.;
  // Ripples in the wake, each fainter than the one before.
  push += sin((u + .75)*5.2)*14.*smoothstep(-.5, -.9, u)*exp((u + .9)*.6)*smoothstep(-4.2, -3., u);
  // A small ring runs out from under the last bead.
  if (ring()) {
    float b = clamp((u_k - .4)/.36, 0., 1.), w = 20.*u_unit;
    push -= 14.*b*(1. - b)*4.*bell((length(p - u_at) - 110.*u_unit*b)/w);
  }
  return vec3(-outward(p)*push*u_unit, 11.*u_unit*bell((u + .1)/.55));
}`,
};
