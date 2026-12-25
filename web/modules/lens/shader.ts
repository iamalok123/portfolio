// One pass, one texture. Outside the lens the canvas is clear, so the printed
// image underneath is always the thing on the page.
export const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`
export const fragment = `precision highp float;
uniform sampler2D art; uniform vec2 size, lens, scale, offset; uniform float radius, press;
vec3 look(vec2 px){ vec2 uv = px / size * scale + offset; return texture2D(art, clamp(uv, .001, .999)).rgb; }
void main(){
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 d = px - lens; float r = length(d) / radius;
  float edge = 1.5 / radius;
  // Soft shadow, dropped down and to the right
  float s = length(px - lens - vec2(.05, .13) * radius) / radius;
  float shade = .42 * smoothstep(1.28, .86, s);
  if (r > 1. + edge) { gl_FragColor = vec4(0., 0., 0., shade); return; }
  // A dome: flat and slightly enlarged in the middle, bending hard at the rim
  float z = sqrt(max(0., 1. - r * r));
  vec3 n = normalize(vec3(d / radius, z + .001));
  float bend = pow(r, 7.);
  float zoom = mix(.88 - press * .16, .46, bend);
  float split = .004 + .026 * bend;
  vec3 c = vec3(look(lens + d * (zoom + split)).r, look(lens + d * zoom).g, look(lens + d * (zoom - split)).b);
  vec3 light = normalize(vec3(-.55, -.75, .55));
  float glare = pow(max(dot(n, light), 0.), 26.) * .75;
  float back = pow(max(dot(n, normalize(vec3(.6, .8, .32))), 0.), 14.) * .30;
  float rim = smoothstep(.90, .995, r);
  float side = dot(normalize(d + .0001), normalize(vec2(-.6, -.8)));
  c *= 1.04 - .16 * smoothstep(.62, 1., r);
  c += glare + back + rim * (.16 + .55 * max(side, 0.) + .22 * max(-side, 0.));
  float a = 1. - smoothstep(1. - edge, 1. + edge, r);
  gl_FragColor = vec4(c * a, a + (1. - a) * shade);
}`
