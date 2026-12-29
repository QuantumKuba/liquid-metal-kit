import type { WaveKind } from './core';

/** A heavy sea of metal swells up, throws a few drops ahead and drains away behind. */
export const tide: WaveKind = {
  name: 'tide',
  duration: 2300,
  from: 'bottom',
  // Lifts slowly, then rolls through at a heavy, even pace.
  front: (k) => 0.8 * k + 0.2 * k * k * (3 - 2 * k),
  glsl: `
// Place along the front in CSS px, measured from the press.
float along(vec2 p){
  vec2 d = p - u_at;
  return ring() ? atan(d.y, d.x)*max(u_front, 80.*u_unit) : dot(d, vec2(-u_axis.y, u_axis.x));
}
// The same place as an angle of the swell: 2 to 3 waves across, whole ones round a ring.
float swellAt(float v){
  if (ring()) return v/max(u_front, 80.*u_unit)*3.;
  float span = abs(u_axis.y)*u_size.x + abs(u_axis.x)*u_size.y;
  return v*6.2832/max(span/2.2, 210.);
}
// How far the front runs ahead of its straight line at v, in u_width.
float rise(float v, float a){
  float grown = smoothstep(.12, .42, u_k);
  float roll = .42*sin(a - 5.5*u_k + 1.) + .13*sin(a*2. + 4.*u_k + 2.4);
  float x = ring() ? 0. : v/(230.*u_unit);
  return roll*(.25 + .75*grown) + (1. - smoothstep(.16, .5, u_k))*(1.35*exp(-x*x) - .35);
}
float seam(vec2 p){
  float a0 = ahead0(p), v = along(p);
  // Shearing the swell by height makes the crests lean over sideways.
  float lean = .5*clamp(a0/u_width, -1.5, 1.5);
  return a0 - u_width*rise(v, swellAt(v) - lean);
}
float metal(vec2 p){
  float s = seam(p), T = max(u_metal, .5), a0 = ahead0(p);
  // Higher than any drop is thrown, or behind the sheet.
  if (a0 > 1.6*u_width + 6.*T + 90.*u_unit || -s > 3.2*u_width + 4.*T) return -99.;
  float v = along(p), a = swellAt(v);
  // The crest: a fat round roll, thick on the swells and slim between them.
  float R = T*(2.1 + .6*sin(a - 5.5*u_k + .4) + .3*sin(a*2. - 3.*u_k));
  // Measured square to the slope, so the flanks stay as fat and as smoothly lit as the tops.
  float tilt = u_width*(rise(v + 2., swellAt(v + 2.)) - rise(v - 2., swellAt(v - 2.)))/4.;
  float c = s/sqrt(1. + tilt*tilt) + R*.3;
  float h = (R*R - c*c)/(2.*R);
  // The sheet it drags along. It wears thin with distance, tears, and is left as beads.
  float back = -s/u_width;
  if (back > -.2 && back < 3.2) {
    vec2 q = vec2(v, s*.55 + u_front*.35)/max(108.*u_unit, 56.);
    // Round a ring the place along it jumps at the far side, so the page's own is used.
    if (ring()) q = (p - u_at)/max(108.*u_unit, 56.);
    float n = snoise(q + vec2(0., u_time*.06))*.8 + .2*snoise(q*1.9 + 5.);
    // It has to sink under the crest before this branch ends, or a crease shows there.
    float sheet = T*(1.15*n + .62 - .62*back - .6*smoothstep(.6, 0., back) - 5.*smoothstep(.15, -.2, back) - 1.3*smoothstep(.74, .94, u_k));
    // Steeper below zero, or the shadow shows where there is no metal yet.
    if (sheet < 0.) sheet *= 3.;
    h = -smin(-h, -sheet, T*.9);
  }
  // Drops thrown up off the crest. They fall back while the sea catches up with them.
  if (a0 < -1.4*u_width - 6.*T) return h;
  float span = ring() ? 6.2832*max(u_front, 80.*u_unit) : abs(u_axis.y)*u_size.x + abs(u_axis.x)*u_size.y;
  vec2 side = vec2(-u_axis.y, u_axis.x);
  for (int i = 0; i < 7; i++) {
    float f = float(i);
    vec2 r = hash2(vec2(f*7.3 + 1.7, f*3.1 + 4.2));
    float t = (u_k - .13 - f*.07)/(.2 + .08*r.y);
    if (t <= 0. || t >= 1.) continue;
    float at = (fract(f*.618 + .2) - .5)*span*.92;
    if (!ring()) at += dot(u_size*.5 - u_at, side);
    float up = u_width*rise(at, swellAt(at)) - T + (T*3. + (30. + 55.*r.x)*u_unit)*4.*t*(1. - t);
    float w = ring() ? at/max(u_front, 80.*u_unit) : 0.;
    vec2 o = ring() ? u_at + vec2(cos(w), sin(w))*(u_front + up) : u_at + u_axis*(u_front + up) + side*at;
    // Grown and shrunk while under the crest, so none pops in.
    float size = T*(.6 + .95*r.y*r.y)*smoothstep(0., .14, t)*smoothstep(1., .86, t) + .01;
    h = -smin(-h, (dot(p - o, p - o) - size*size)/(2.*size), T*.8);
  }
  return h;
}
vec3 lens(vec2 p){
  float u = seam(p)/u_width;
  float push = bell((u - .25)/.8)*38. - bell((u + 1.5)/1.1)*16.;
  return vec3(-outward(p)*push*u_unit, 15.*u_unit*bell((u + .3)/1.2));
}`,
};
