/**
 * MODIFIED FILE NOTICE (Apache-2.0 §4b): the stripe profile, the colour split
 * and the colour burn are adapted from Paper Shaders' `liquidMetal`,
 * Copyright (c) Paper Design, Inc., Apache-2.0. Changes: colours one spot of
 * a surface that brings its own shape, so bands follow that surface's slope
 * and depth instead of a fixed shape or image, and rims have a floor of light.
 */

/** u_ink[0]: tint. u_set: repetition, softness, red shift, blue shift, distortion, contour, direction x, direction y. */
export const MOLTEN_LOOK = `
// One channel of the bands: bright, dark hairline, bright hairline, dark, then a long fall to dark.
float moltenBand(float hi, float lo, float s, float blur, float bump, float tint){
  vec2 w = vec2(.12*(1. - .4*bump), .07*(1. + .4*bump));
  float two = 2.*blur;
  float c = mix(lo, hi, smoothstep(0., two, s));
  c = mix(c, lo, smoothstep(w.x, w.x + two, s));
  float b = w.x + .4*(1. - bump)*w.y;
  c = mix(c, hi, smoothstep(b, b + two, s));
  b = w.x + .5*(1. - bump)*w.y;
  c = mix(c, lo, smoothstep(b, b + two, s));
  b = w.x + w.y;
  c = mix(c, hi, smoothstep(b, b + two, s));
  c = mix(c, mix(hi, lo, smoothstep(0., 1., (s - b)/(1. - b))), smoothstep(b, b + .5*blur, s));
  // Colour burn: highlights stay white, everything below sinks into the tint.
  return 1. - min(1., (1. - c)/max(tint, .02));
}
vec3 lookMolten(Spot s){
  float rep = u_set[0], contour = u_set[5];
  vec2 way = vec2(u_set[6], u_set[7]);
  float t = s.t*.3, along = dot(s.q, way), across = dot(s.q, vec2(-way.y, way.x));
  // A slow swell keeps wide surfaces from looking ruled. Ripples come on top.
  float swell = snoise(vec2(across*.42 + 3.1, along*.3 - t*.35));
  float ripple = snoise(s.q*.85 - t);
  float edge = s.thin ? 0. : s.edge*s.edge;
  float bump = clamp((1. - edge)*(.55 + .3*swell), 0., 1.);
  float dir = (along*.62 + .2*swell + u_set[4]*.5*ripple*(1. - edge))*rep;
  // Near the edge the bands lean over and run along it. Only a few fit there, however many the flat has.
  dir += ((.15 + .55*contour)*edge + .3*dot(s.n, way))*min(rep, 1.6 + .2*rep) - t;
  float fw = min(fwidth(dir), .25);
  float away = clamp(1. - bump, 0., 1.);
  // Far shifts are eased in: a part is smaller than a stage and turns to pure red and navy sooner.
  vec2 shift = vec2(u_set[2], u_set[3]);
  shift *= .05/(1. + .2*abs(shift));
  float red = (away + .25*ripple + .3)*shift.x;
  float blue = (away*1.3 - .2*edge + .2*swell + .2)*shift.y;
  float blur = .004 + u_set[1]/15. + fw;
  vec3 lo = vec3(.1, .1, .15);
  vec3 c = vec3(moltenBand(.98, lo.r, fract(dir + red), blur, bump, u_ink[0].r),
                moltenBand(.98, lo.g, fract(dir), blur, bump, u_ink[0].g),
                moltenBand(1., lo.b, fract(dir - blue), blur, bump, u_ink[0].b));
  // A thin rim is lost where it goes dark on a dark page or white on a light one, so it keeps clear of both.
  vec3 glow = .2 + .8*u_ink[0];
  if (s.thin) return max(c*.88, glow*(.42 + .14*swell));
  // Dark tints would lose their outline on a dark page: a faint light follows the edge.
  c = max(c, glow*mix(1., .5, u_ink[0].g)*smoothstep(.5, 1., s.edge));
  // Under dark text the shadows take the tint's hue instead of going to grey.
  c = max(c, u_ink[0]/max(max(u_ink[0].r, u_ink[0].g), max(u_ink[0].b, .05))*u_pale*.7);
  c += (.3 + .7*u_ink[0])*max(0., -s.n.y)*.22;
  return c*(1. - .3*max(0., s.n.y));
}
`;
