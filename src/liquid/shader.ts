/**
 * Liquid surface shader.
 *
 * MODIFIED FILE NOTICE (Apache-2.0 §4b): the banded chrome response
 * (`chrome`) and the red/blue channel dispersion are adapted from Paper
 * Shaders' `liquidMetal`, Copyright (c) Paper Design, Inc., Apache-2.0.
 * `snoise` is the simplex noise by Ian McEwan / Ashima Arts (MIT), as shipped
 * in Paper Shaders. Changes: the fixed shapes and image mask are replaced by a
 * signed-distance field built from moving bodies that merge, surface normals
 * come from that field, and colours, flow and pointer dent are per surface.
 */
import { GLSL_LOOKS } from './effects/looks';

export const MAX_BODIES = 24;
export const MAX_STROKES = 32;

export const GLSL_NOISE = `vec3 permute(vec3 x){ return mod(((x*34.)+1.)*x, 289.); }
float snoise(vec2 v){
  const vec4 C = vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.,0.) : vec2(0.,1.);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod(i, 289.);
  vec3 p = permute(permute(i.y + vec3(0.,i1.y,1.)) + i.x + vec3(0.,i1.x,1.));
  vec3 m = max(.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.);
  m = m*m; m = m*m;
  vec3 x = 2.*fract(p*C.www) - 1.;
  vec3 h = abs(x) - .5;
  vec3 a0 = x - floor(x + .5);
  m *= 1.79284291400159 - .85373472095314*(a0*a0 + h*h);
  vec3 g;
  g.x = a0.x*x0.x + h.x*x0.y;
  g.yz = a0.yz*x12.xz + h.yz*x12.yw;
  return 130.*dot(m, g);
}

`;
export const GLSL_CHROME = `// One channel of the banded reflection: two thin streaks, then a long falloff.
float chrome(float hi, float lo, float s, float blur){
  float c = mix(lo, hi, smoothstep(0., 2.*blur, s));
  c = mix(c, lo, smoothstep(.13, .13 + 2.*blur, s));
  c = mix(c, hi, smoothstep(.20, .20 + 2.*blur, s));
  float g = mix(hi, lo, smoothstep(0., 1., (s - .32) / .68));
  return mix(c, g, smoothstep(.32, .32 + blur, s));
}
`;

export const LIQUID_VERT = `#version 300 es
layout(location=0) in vec2 a_position;
void main(){ gl_Position = vec4(a_position, 0., 1.); }`;

export const LIQUID_FRAG = `#version 300 es
precision highp float;
uniform vec2 u_size;      // canvas, CSS px
uniform float u_dpr;
uniform float u_time;
uniform int u_count;
uniform vec4 u_box[${MAX_BODIES}];     // centre xy, half size xy (CSS px)
uniform float u_radius[${MAX_BODIES}];
uniform float u_merge;    // merge distance, CSS px
uniform float u_outline;  // 0 = solid, else ring thickness in CSS px
uniform vec4 u_fill;      // premultiplied fill inside an outline
uniform vec4 u_arc;       // radius, thickness, start, sweep (radians)
uniform vec2 u_arcAt;     // arc centre
uniform int u_strokes;
uniform vec4 u_stroke[${MAX_STROKES}];  // line from xy to zw
uniform vec2 u_strokeR[${MAX_STROKES}];  // radius at xy and at zw
uniform vec4 u_frame;     // centre xy, half size xy of a metal frame
uniform vec2 u_frameRT;   // corner radius, thickness (0 = no frame)
uniform vec4 u_wave;      // origin xy, distance travelled, added thickness
uniform vec3 u_swell;     // x, added thickness, spread
uniform vec4 u_dent;      // centre xy, displacement xy
uniform float u_dentSize;
uniform float u_bevel;
uniform float u_pattern;  // CSS px per unit of reflection pattern
uniform bool u_hasSdf;
uniform sampler2D u_sdf;
uniform bool u_hasSdfTo;
uniform sampler2D u_sdfTo;
uniform vec3 u_pour;      // where the front is down the canvas (0..1), how tall it is, and its swell in CSS px
uniform vec3 u_light, u_dark, u_accentA, u_accentB;
uniform float u_accent;   // share of the metal the accents cover
uniform float u_frameMerge;
uniform float u_dispersion, u_repetition, u_softness, u_distortion;
out vec4 fragColor;

const float TAU = 6.28318530718;

${GLSL_NOISE}float smin(float a, float b, float k){
  if (k <= 0.) return min(a, b);
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h*h*k*.25;
}
float box(vec2 p, vec2 b, float r){
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}
float arc(vec2 p){
  float len = length(p);
  float a = mod(atan(p.x, -p.y) - u_arc.z, TAU);
  float half_ = u_arc.y * .5;
  if (a <= u_arc.w) return abs(len - u_arc.x) - half_;
  vec2 s = u_arc.x * vec2(sin(u_arc.z), -cos(u_arc.z));
  float e_ = u_arc.z + u_arc.w;
  vec2 e = u_arc.x * vec2(sin(e_), -cos(e_));
  return min(length(p - s), length(p - e)) - half_;
}
// Distance to the merged body, before any outline is cut from it.
float field(vec2 p){
  if (u_dentSize > 0.) {
    vec2 q = p - u_dent.xy;
    p -= u_dent.zw * exp(-dot(q, q) / (2.*u_dentSize*u_dentSize));
  }
  float d = 1e4;
  if (u_hasSdf) {
    vec2 uv = p / u_size;
    d = texture(u_sdf, uv).r;
    if (u_hasSdfTo) {
      // Above the front it is the new shape already, below it still the old one, and at the front the metal of both runs together.
      float front = (uv.y - u_pour.x) / u_pour.y;
      d = mix(d, texture(u_sdfTo, uv).r, smoothstep(1., -1., front)) - u_pour.z * exp(-1.7 * front * front);
    }
  }
  if (u_arc.y > 0. && u_arc.w > 0.) d = min(d, arc(p - u_arcAt));
  for (int i = 0; i < ${MAX_STROKES}; i++) {
    if (i >= u_strokes) break;
    vec2 a = p - u_stroke[i].xy, b = u_stroke[i].zw - u_stroke[i].xy;
    float t = clamp(dot(a, b) / max(dot(b, b), 1e-4), 0., 1.);
    d = smin(d, length(a - b*t) - mix(u_strokeR[i].x, u_strokeR[i].y, t), u_merge);
  }
  for (int i = 0; i < ${MAX_BODIES}; i++) {
    if (i >= u_count) break;
    d = smin(d, box(p - u_box[i].xy, u_box[i].zw, u_radius[i]), u_merge);
  }
  return d;
}
float surface(float d){ return u_outline > 0. ? abs(d + u_outline*.5) - u_outline*.5 : d; }
// A rim whose thickness swells where a wave passes. It grows inwards only.
float frame(vec2 p){
  if (u_frameRT.y <= 0.) return 1e4;
  float w = length(p - u_wave.xy) - u_wave.z, s = p.x - u_swell.x;
  float t = u_frameRT.y + u_wave.w*exp(-w*w/1800.) + u_swell.y*exp(-s*s/(2.*u_swell.z*u_swell.z + 1e-4));
  float d = box(p - u_frame.xy, u_frame.zw, u_frameRT.x);
  return abs(d + t*.5) - t*.5;
}
float total(vec2 p){ return smin(surface(field(p)), frame(p), u_frameMerge); }

${GLSL_CHROME}
${GLSL_LOOKS}
void main(){
  vec2 p = vec2(gl_FragCoord.x, u_size.y*u_dpr - gl_FragCoord.y) / u_dpr;
  float body = field(p);
  float rim = frame(p);
  float d = smin(surface(body), rim, u_frameMerge);
  float a = clamp(.5 - d*u_dpr, 0., 1.);
  float inside = u_outline > 0. ? clamp(.5 - (body + u_outline*.5)*u_dpr, 0., 1.) : 0.;
  // Keep a margin: the derivative below needs valid neighbours at the edge.
  if (d*u_dpr > 3. && inside <= 0.) { fragColor = vec4(0.); return; }

  // Solid metal takes its slope over three staggered rings. Read at a point, it would jump along every centre line
  // and wherever a round end meets a straight side, and each jump shows as a crease in the reflection.
  // The rings start small at the edge, so metal next to other metal does not read its neighbour.
  float depth = -d, e = max(u_hasSdf ? 1.5 : .75, min(u_bevel*.35 + max(0., depth)*1.5, u_bevel*.75));
  vec2 g = vec2(0.);
  if (depth < 2.*u_bevel) {
    float mean = 0.;
    for (int i = 0; i < 18; i++) {
      float turn = float(i)*TAU/18.;
      vec2 o = vec2(cos(turn), sin(turn)) * (1. - .29*float(i % 3));
      float v = total(p + o*e);
      g += o*v; mean += v/18.;
    }
    g /= 5.04*e;                              // half the sum of the squared radii, so a plain slope reads as 1
    float gl = length(g);
    if (gl > 1.) g /= gl;
    depth = mix(depth, -mean, smoothstep(0., .8*u_bevel, depth));
  }
  float x = clamp(depth / u_bevel, 0., 1.);
  float tilt = 1. - x;                        // 1 at the rim, easing to 0 on the flat
  vec2 n = g * tilt * tilt;
  // A hairline is too thin to show a rounded profile; bands across it read as wobble.
  n *= rim < surface(body) ? .12 : smoothstep(.5, 4., u_bevel);
  float nz = sqrt(max(0., 1. - dot(n, n)));

  vec2 q = p / u_pattern;
#ifdef LOOK
    bool thin = rim < surface(body) || (u_outline > 0. && u_outline < 5.);
    vec3 l = look(Spot(p, q, p/u_size, max(0., -d), tilt, n, u_time, thin));
    fragColor = vec4(l*a, a) + u_fill * inside * (1. - a);
    return;
#endif
  float noise = snoise(q*.9 + vec2(u_time*.11, -u_time*.17));
  // The slope turns ever faster towards the rim, so the reflections bend round it and run out along it.
  float dir = q.x*.55 + q.y*.85 + n.y*.42 + n.x*.22 + (1. - sqrt(1. - .9*min(1., dot(n, n))))*.75;
  dir += u_distortion * noise * .45;
  dir = dir * u_repetition - u_time*.3;
  float split = u_dispersion * (.05 + .10*(1. - nz) + .04*noise);

  float sr = fract(dir + split), sg = fract(dir), sb = fract(dir - split*1.3);
  float fw = min(fwidth(dir), .25);
  float blur = .012 + u_softness*.11 + fw;
  vec3 c = vec3(chrome(u_light.r, u_dark.r, sr, blur),
                chrome(u_light.g, u_dark.g, sg, blur),
                chrome(u_light.b, u_dark.b, sb, blur));
  // Bands finer than a few pixels would sparkle, so they settle into their average.
  c = mix(c, mix(u_dark, u_light, .6), smoothstep(.12, .45, fwidth(dir)));
  if (u_accent > 0.) {
    // Two inks carried by slower, larger eddies than the reflection itself.
    vec2 f = q*.55 + .35*vec2(noise, -noise) + vec2(-u_time*.07, u_time*.05);
    float body_ = snoise(f), mixAB = smoothstep(-.35, .35, snoise(f*.8 + 7.3 - u_time*.04));
    float cover = smoothstep(1. - 2.*u_accent - .45, 1. - 2.*u_accent + .45, body_ + .15*n.y);
    vec3 ink = mix(u_accentA, u_accentB, mixAB);
    float lum = dot(c, vec3(.2126, .7152, .0722));
    c = mix(c, ink*(.3 + .85*lum) + .3*lum*lum*lum, cover);
  }
  // A hairline that went fully dark would look broken against a dark page.
  if (rim < surface(body) || (u_outline > 0. && u_outline < 4.)) c = max(c, u_light*.3);
  // Overhead light: a lit top edge and a grounded lower one.
  c += u_light * max(0., -n.y) * .28;
  c *= 1. - .38 * max(0., n.y);
  c = clamp(c, 0., 1.);
  fragColor = vec4(c*a, a) + u_fill * inside * (1. - a);
}`;
