export const vertex = /* glsl */ `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uVelocity;
uniform float uHover;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  float bend = sin(uv.x * 3.14159265);
  p.y += bend * uVelocity * 0.05;
  p.z += bend * uHover * 0.04;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const common = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec2 uPlane;
uniform float uTime;
uniform float uHover;
uniform float uVelocity;
uniform float uReveal;
uniform vec2 uMouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}
float revealMask(vec2 uv) {
  float edge = uReveal * 1.25 - 0.12 + (noise(uv * vec2(6.0, 2.0) + uTime * 0.2) - 0.5) * 0.1;
  return smoothstep(edge, edge - 0.08, uv.y);
}`;

export const imageFragment = /* glsl */ `
${common}
uniform sampler2D tMap;
uniform vec2 uImage;
vec2 cover(vec2 uv) {
  vec2 r = vec2(
    min((uPlane.x / uPlane.y) / (uImage.x / uImage.y), 1.0),
    min((uPlane.y / uPlane.x) / (uImage.y / uImage.x), 1.0)
  );
  return uv * r + (1.0 - r) * 0.5;
}
void main() {
  vec2 uv = vUv;
  vec2 c = uv - 0.5;
  uv = 0.5 + c * (1.0 - uHover * 0.05);
  vec2 dir = (uv - uMouse) * uHover;
  uv += dir * 0.035 * smoothstep(0.6, 0.0, length(vUv - uMouse));
  float shift = abs(uVelocity) * 0.0035 + uHover * 0.003;
  vec2 t = cover(uv);
  float r = texture2D(tMap, t + vec2(shift, 0.0)).r;
  float g = texture2D(tMap, t).g;
  float b = texture2D(tMap, t - vec2(shift, 0.0)).b;
  gl_FragColor = vec4(r, g, b, 1.0) * revealMask(vUv);
}`;

export const proceduralFragment = /* glsl */ `
${common}
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform float uSeed;
void main() {
  vec2 uv = vUv;
  float aspect = uPlane.x / max(uPlane.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 2.1 + uSeed * 4.3;
  float t = uTime * 0.08;
  vec2 m = (uMouse - 0.5) * (0.28 + uHover * 0.55);
  float field = fbm(p + vec2(t * 0.5, -t * 0.35) + m * 0.45);
  float field2 = fbm(p * 1.4 - vec2(t * 0.3) + vec2(field * 1.2));
  // Topographic architectural signal contours
  float bands = abs(fract((field * 5.5 + field2 * 2.5) - 0.5) - 0.5) * 2.0;
  float contour = 1.0 - smoothstep(0.0, 0.14, bands);
  vec3 col = mix(uC1, uC2, smoothstep(0.25, 0.85, field));
  col = mix(col, uC3, contour * (0.35 + uHover * 0.35));
  float dist = length(uv - uMouse);
  col += uC3 * smoothstep(0.45, 0.0, dist) * (0.06 + uHover * 0.14);
  col += (hash(uv * uPlane + fract(uTime)) - 0.5) * 0.028;
  gl_FragColor = vec4(col, 1.0) * revealMask(vUv);
}`;
