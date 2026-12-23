import type { WaveKind } from './core';

/** A rope of metal runs out through the view, beading as it goes. The plainest wave, and the pattern for the others. */
export const flood: WaveKind = {
  name: 'flood',
  duration: 1700,
  from: 'press',
  front: (k) => 1 - (1 - k) ** 1.7,
  glsl: `
float seam(vec2 p){ return ahead0(p) - u_width*.22*snoise(p/(240.*u_unit) + vec2(u_time*.35, 0.)); }
float metal(vec2 p){
  float s = seam(p), T = max(u_metal, .5);
  float wake = bell((s + u_width*.55)/(u_width*.7));
  return T*(1.7*exp(-s*s/(2.*T*T)) - 1.) + T*1.25*wake*snoise(p/max(T*3.4, 62.*u_unit) - vec2(0., u_time*.5));
}
vec3 lens(vec2 p){
  float u = seam(p)/u_width;
  float push = bell(u)*34. - bell((u + 2.2)/1.2)*13.;
  return vec3(-outward(p)*push*u_unit, 17.*u_unit*bell((u*.55 + .25)/.9));
}`,
};
