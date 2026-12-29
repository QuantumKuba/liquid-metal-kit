import type { WaveKind } from './core';

/**
 * A smooth bowed blade of mercury crosses the view like a squeegee. It bends
 * the view beside it as a glass rod would, and sheds three thin ribbons that
 * neck, snap into rows of beads and shrink away.
 */
export const sweep: WaveKind = {
  name: 'sweep',
  duration: 1800,
  from: 'left',
  // Gathers speed, glides, settles: the blade is out of the view at about k 0.75.
  front: (k) => 1 - (1 - k ** 1.3) ** 1.5,
  glsl: `
// Along the blade: x in px from the press, y the same as -1..1 of the longer arm.
vec2 along(vec2 p){
  if (ring()) return vec2(0.);
  vec2 side = vec2(-u_axis.y, u_axis.x);
  float c = dot(p - u_at, side), a = dot(-u_at, side), b = dot(u_size - u_at, side);
  return vec2(c, c/max(max(abs(a), abs(b)), 1.));
}
// How deep the blade bows. It flexes as it picks up speed and relaxes on the way out.
float bow(vec2 c){
  if (ring()) return 0.;
  float arm = abs(c.x)/max(abs(c.y), 1e-4);
  return min(1.55*u_width, .4*max(arm, 1.))*(.45 + .55*sin(3.1416*smoothstep(.02, 1.1, u_k)));
}
float seam(vec2 p){
  vec2 c = along(p);
  return ahead0(p) - bow(c)*(.5 - c.y*c.y);
}
// Turns a distance along the travel into one square to the bowed blade.
float square(vec2 c){
  float slope = abs(c.x) < .01 ? 0. : 2.*bow(c)*c.y*c.y/c.x;
  return inversesqrt(1. + slope*slope);
}
float blade(vec2 c){
  return max(u_metal, .5)*(ring() ? .95 : 1.35 - .95*smoothstep(0., 1.1, abs(c.y)))*(1. + .05*sin(c.x/(70.*u_unit) - u_time*1.1));
}
// Ribbon i: x = how far it trails the blade, y = half-thickness, z = how far it has broken up, 0..1.
vec3 ribbon(float i, vec2 c){
  float t = u_k - .17 - i*.075;
  // The thin ends let go first and the break runs in towards the middle.
  float early = .07*c.y*c.y;
  float lag = u_width*(.95 + .55*(2. - i))*smoothstep(-.03, .42, t + early);
  float broken = smoothstep(.13, .33, t + early);
  float r = (11. - 1.5*i)*u_metal/24.*smoothstep(0., .05, t);
  r *= mix(1., .55, smoothstep(.02, .18, t))*mix(1., 1.9, broken)*(1. - smoothstep(.29, .47, t + early));
  return vec3(lag, r, broken);
}
float metal(vec2 p){
  vec2 c = along(p);
  float s = seam(p), sq = square(c), T = blade(c), k = 12.*u_unit;
  // Steep in front, longer behind.
  float d = s*sq; if (d < 0.) d /= 1.5;
  float m = (T*T - d*d)/(2.*T);
  // Well ahead of the blade, and behind the last ribbon, there is nothing more.
  if (s*sq > T + 4.*k || (s + 2.1*u_width)*sq < -1.05*u_metal - 4.*k) return min(m, -99.);
  float turn = ring() ? atan(p.y - u_at.y, p.x - u_at.x) : 0.;
  for (int j = 0; j < 3; j++) {
    float i = float(j);
    vec3 b = ribbon(i, c);
    if (b.y < .05) continue;
    float gap = (68. - 8.*i)*u_unit, y = c.x/gap + i*.37 + .12*sin(c.x/(90.*u_unit) + i*2.);
    // Around a ring the beads must come out whole.
    if (ring()) { b.y *= smoothstep(8.*u_unit, 60.*u_unit, u_front - b.x); float n = 18. + 4.*i; y = turn*n/6.2832 + i*.37; gap = 6.2832*max(u_front - b.x, 1.)/n; }
    // No two beads quite the same size.
    b.y *= 1. + .2*sin(ring() ? turn*5. + i : y*2.3 + i);
    float q = sin(3.1416*y)*gap/(3.1416*sq), e = (s + b.x)*sq;
    // One formula from ribbon to beads: with z at 0 a straight ribbon, at 1 a round bead in each gap.
    float far = e*e + q*q*b.z*b.z, f = (b.y*b.y - far)/(b.y + sqrt(far + b.y*b.y*.5) + .001);
    // Sink it once it is nearly gone, or its shadow outlives it.
    f -= 9.*u_unit*(1. - smoothstep(0., 2.5*u_unit, b.y));
    m = -smin(-m, -f, k);
  }
  return m;
}
vec3 lens(vec2 p){
  vec2 c = along(p);
  float s = seam(p), sq = square(c), R = blade(c)*3.7;
  // Out of reach of the blade and of the ribbons.
  if (s*sq > 1.8*R || (s + 2.1*u_width)*sq < -9.5*u_metal) return vec3(0.);
  vec2 n = outward(p);
  if (!ring() && abs(c.x) > .01) n = normalize(n + vec2(-u_axis.y, u_axis.x)*2.*bow(c)*c.y*c.y/c.x);
  // A glass rod: stretched near the axis, squeezed towards its sides, untouched outside.
  float d = s*sq, u = d/R, u4 = u*u*u*u;
  vec2 move = -n*d*.78*exp(-u4);
  // The ribbons are thin rods of their own.
  for (int j = 0; j < 3; j++) {
    vec3 b = ribbon(float(j), c);
    float w = max(b.y*3.2, 1.), e = (s + b.x)*sq;
    move -= n*e*.9*bell(e/w)*smoothstep(1., 4., b.y);
  }
  return vec3(move, 1.5*u_unit*exp(-u4));
}`,
};
