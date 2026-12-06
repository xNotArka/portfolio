import { gsap } from 'gsap';
import { onPage, onScroll, setBackground, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const SIGNAL_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime, uScroll, uVelocity, uPulse;
uniform vec2 uMouse, uResolution;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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
    p = p * 2.02 + vec2(1.7, -1.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.3;

  // Drift gently at rest and bend softly around cursor + scroll progress
  float t = uTime * 0.09 + uScroll * 1.4;
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
  float dMouse = length((vUv - 0.5) * vec2(aspect, 1.0) - m);
  float fieldA = fbm(p + vec2(t * 0.4, -t * 0.25));
  float fieldB = fbm(p * 1.35 + vec2(fieldA * 1.4, -t * 0.18) - m * 0.18);

  // Subtle contour ridges that stay strictly low-luminance so text contrast exceeds 7:1 everywhere
  float wave = fieldA * 4.8 + fieldB * 2.4 + smoothstep(0.6, 0.0, dMouse) * 0.45 + abs(uVelocity) * 0.015;
  float ridge = 1.0 - smoothstep(0.0, 0.11, abs(fract(wave) - 0.5) * 2.0);

  vec3 ground = vec3(0.035, 0.047, 0.043);      // #090C0B
  vec3 pine = vec3(0.062, 0.138, 0.108);        // quiet botanical pine tint
  vec3 signal = vec3(0.14, 0.44, 0.24);         // restrained emerald ridge highlight

  vec3 col = mix(ground, pine, smoothstep(0.32, 0.82, fieldA) * 0.46);
  col = mix(col, signal, ridge * (0.105 + 0.14 * smoothstep(0.7, 0.0, dMouse) + uPulse * 0.16));

  // Subtle fine film grain
  col += (hash(vUv * uResolution + fract(uTime)) - 0.5) * 0.015;
  gl_FragColor = vec4(col, 1.0);
}`;

const uniforms = {
  uPulse: { value: 0 },
};

export function triggerSignalPulse() {
  if (prefersReducedMotion()) return;
  gsap.fromTo(
    uniforms.uPulse,
    { value: 1 },
    { value: 0, duration: 1.1, ease: 'expo.out', overwrite: true }
  );
}

export function startSignal() {
  const prog = setBackground(SIGNAL_FRAG, uniforms);
  if (!prog) {
    document.documentElement.style.background =
      'radial-gradient(110% 80% at 75% 18%, #10201A 0%, #090C0B 64%)';
  }

  let current = 0;
  onScroll(({ progress }) => {
    current = progress;
    const bar = document.querySelector<HTMLElement>('[data-relay-progress]');
    if (bar) {
      if (progress <= 0.004) {
        bar.style.opacity = '0';
        bar.style.transform = 'scaleX(0)';
      } else {
        bar.style.opacity = '1';
        bar.style.transform = `scaleX(${Math.min(1, progress)})`;
      }
    }
  });

  onPage(() => {
    const node = document.querySelector<HTMLElement>('[data-idle-orb]');
    const updateClock = () => {
      const clockEl = document.querySelector<HTMLElement>('[data-kendal-clock]');
      if (!clockEl) return;
      try {
        const now = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        clockEl.textContent = `${now} UTC+7`;
      } catch {
        clockEl.textContent = 'UTC+7';
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);

    const tick = () => {
      if (!node || prefersReducedMotion()) return;
      const dx = Math.sin(idle.t * 0.8 + current * 3) * 4 + idle.x * 12;
      const dy = Math.cos(idle.t * 0.65) * 4 + idle.y * 12;
      node.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    };
    gsap.ticker.add(tick);
    return () => {
      clearInterval(timer);
      gsap.ticker.remove(tick);
    };
  });
}
