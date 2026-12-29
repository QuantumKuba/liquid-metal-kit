import type { WaveKind } from './core';

/** Metal poured over the edge: fingers with heavy beads run ahead of a thick hem, the sheet behind it thins and tears. */
export const pour: WaveKind = {
  name: 'pour',
  duration: 2300,
  from: 'top',
  // Slow to spill over the edge, then an even run.
  front: (k) => Math.min(1, 1.03 * (0.85 * k + 0.15 * k * k * (3 - 2 * k))),
  glsl: `
// Streaks: long along the way, narrow across it. The ring reads noise in polar form, so there is no cut in it.
vec2 grain(vec2 p, float across, float along, float slide){
  vec2 d = p - u_at;
  if (!ring()) return vec2(dot(d, vec2(-u_axis.y, u_axis.x))/across, (dot(d, u_axis) - slide)/along);
  float r = length(d);
  return d/max(r, .001)*(5.*60.*u_unit/across + (r - slide)/along);
}
// Place across the way: an angle in the ring, its like for a straight front.
float turnOf(vec2 p){
  vec2 d = p - u_at;
  return ring() ? atan(d.y, d.x) : dot(d, vec2(-u_axis.y, u_axis.x))/(300.*u_unit);
}
// How far the hem hangs ahead of the front. Whole multiples of the angle, so a ring closes.
float hem(float t){
  float f = u_front/(420.*u_unit);
  return u_width*(.13*sin(2.*t + f + 1.) + .11*sin(3.*t - f*1.3) + .07*sin(7.*t + f*1.7));
}
float seam(vec2 p){ return ahead0(p) - hem(turnOf(p)) + u_width*.42; }

// A round strand or bead: a dome inside, plain distance outside, slope 1 where they meet.
float dome(float r, float w){ return r < w ? (w*w - r*r)/(2.*w) : w - r; }

float metal(vec2 p){
  float T = max(u_metal, .5), U = u_unit, a = ahead0(p), t = turnOf(p), lip = hem(t) - a;

  float drip = -99., gather = 0.;
  // Fingers, one to a cell across the way. The hem sags towards each of them.
  vec2 d = p - u_at;
  float W = 100.*U, n = 0., r = 1., c;
  if (ring()) {
    n = max(5., floor(u_reach*1.8/W));
    r = length(d);
    c = (t/6.283185 + .5)*n;
  } else c = t*300.*U/W + 40.;
  float px = ring() ? 6.283185*r/n : W, slim = min(1., px/W);
  float grown = ring() ? smoothstep(0., 2.5*u_width, u_front) : smoothstep(-1.7*u_width, .8*u_width, u_front);
  if (a > -u_width*1.3) for (int j = -1; j <= 1; j++) {
    float id = floor(c) + float(j);
    vec2 key = vec2(n > 0. ? mod(id, n) : id, 3.7), q = hash2(key), z = hash2(key + 17.3);
    // A finger hangs from the hem at its own middle, else a sloping hem would shear it.
    float mid = id + .5 + (q.x - .5)*.5;
    float y = a - hem(n > 0. ? (mid/n - .5)*6.283185 : (mid - 40.)*W/(300.*U));
    float x = (mid - c)*px;
    float way = u_front/(100.*U);
    // Each runs at its own pace: it gains on the hem and falls back again.
    float len = u_width*grown*(.35 + 1.5*q.y*q.y + .28*sin(way*(.7 + .7*z.x) + z.y*6.28));
    float bead = T*(.8 + .7*z.x)*slim*(.4 + .6*grown), neck = bead*(.27 + .16*z.y);
    // Some let their bead go once the front has come this far.
    float since = z.y > .45 ? (u_front - u_width*(.4 + 4.*fract(z.x*7.3)))/(100.*U) : -9.;
    float strain = smoothstep(-1.3, 0., since), after = max(since, 0.);
    float stem = len*(1. - .45*smoothstep(0., 1.6, since)) - bead*strain*.6;
    float drop = len + strain*bead*1.6 + u_width*(.5*after + .75*after*after);
    float tip = mix(neck, bead*.75, smoothstep(.3, 2.2, since));
    float f = dome(length(vec2(x, max(y - stem, 0.))), neck);
    f = -smin(-f, -dome(length(vec2(x, y - stem)), tip), T*.5);
    float thread = neck*(1. - 1.15*strain) - after*T;
    if (thread > 0.) f = -smin(-f, -dome(length(vec2(x, max(y - drop, 0.) + max(stem - y, 0.))), thread), T*.4);
    float dy = y - drop;
    f = -smin(-f, -dome(length(vec2(x, dy*(dy < 0. ? .72 : 1.))), bead), T*.7);
    // Its root sinks into the sheet.
    float root = max(-y, 0.);
    f -= root*root/(u_width*.16);
    drip = -smin(-drip, -f, T*.5);
    gather += bell(x/(px*.27))*(.14 + .16*q.y)*grown;
  }

  lip += u_width*gather*smoothstep(-1., -.2, a/u_width);
  // The sheet: a fat lip at the hem, thinning behind it until the streaks tear it open.
  if (lip < -3.*T) return drip;
  if (lip > 4.*u_width) return -99.;
  float streak = snoise(grain(p, 74.*U, 150.*U, u_front*.6));
  float fine = snoise(grain(p, 56.*U, 700.*U, u_front*.7) + 9.);
  // In the middle of a ring the streaks crowd together, so they start further out.
  float calm = ring() ? smoothstep(40.*U, 300.*U, length(p - u_at)) : 1.;
  float edge = lip > 0. ? 1.4*T*(1. - exp(-lip/(1.4*T))) : lip;
  float behind = max(0., lip/u_width - .5);
  float left = T*(1.9 - 1.6*behind*behind/(behind + .25) + 1.7*streak*calm*smoothstep(.5, 1.3, lip/u_width));
  // Steeper below the surface: strands end crisply and cast no shadow once gone.
  left += 4.*min(left + 2., 0.);
  float h = smin(edge, left, T) + T*.28*calm*fine*smoothstep(0., T, lip);
  return -smin(-h, -drip, T*.7);
}
vec3 lens(vec2 p){
  float u = seam(p)/u_width;
  float push = bell((u - .3)/.9)*32. - bell((u + 1.5)/.7)*9.;
  return vec3(-outward(p)*push*u_unit, 13.*u_unit*bell((u - .35)/.75));
}`,
};
