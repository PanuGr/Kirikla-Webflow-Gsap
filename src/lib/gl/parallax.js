import * as THREE from 'three';
import { createRenderer, runLoop } from './shared.js';

const FOV = 35;
const DIST = 3;
const MARGIN = 1.3; // default plane oversize so camera moves (scroll + pointer) never show an edge; override with data-margin

// ---------- Base plane shader (parallax + depth fog) ----------
// Effects are switched on with GLSL #defines set from data-fx via material.defines.
// A canvas without data-fx compiles none of the effect code — zero cost.
const VERT = `
uniform sampler2D uDepth;
uniform float uStrength;
uniform float uInvert;
varying vec2 vUv;
varying float vDepth;
void main() {
  vUv = uv;
  float d = mix(texture2D(uDepth, uv).r, 1.0 - texture2D(uDepth, uv).r, uInvert);
  vDepth = d;
  vec3 p = position;
  p.z += (d - 0.5) * uStrength;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const FRAG = `
uniform sampler2D uMap;
uniform vec3 uFog;
uniform float uFogAmt;
varying vec2 vUv;
varying float vDepth;

// ---------- Focus pull (beat 2) ----------
// Spiral-blur: radius = abs(depth - focus) * blur. Driven by --focus CSS custom property.
#ifdef FX_FOCUS
uniform float uFocus;
uniform float uBlur;
vec3 sampleFocus(sampler2D map, vec2 uv, float depth, float focus, float blurAmt) {
  float diff = abs(depth - focus);
  float r = diff * blurAmt;
  if (r < 0.001) return texture2D(map, uv).rgb;
  vec3 acc = vec3(0.0);
  #ifdef MOBILE
  const int SAMPLES = 6;
  #else
  const int SAMPLES = 12;
  #endif
  float goldenAngle = 2.399963;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i);
    float radius = sqrt((fi + 0.5) / float(SAMPLES)) * r;
    float theta = fi * goldenAngle;
    vec2 offset = vec2(cos(theta), sin(theta)) * radius;
    acc += texture2D(map, uv + offset).rgb;
  }
  return acc / float(SAMPLES);
}
#endif

// ---------- Light shafts (beat 3) ----------
// Screen-space god-ray march toward uLightPos, sampling bright pixels only, with decay.
#ifdef FX_SHAFTS
uniform vec2 uLightPos;
uniform float uShaftsIntensity;
uniform float uShaftsThreshold;
uniform float uShaftsDecay;
uniform float uShaftsDensity;
uniform float uShaftsWeight;

vec3 sampleShafts(sampler2D map, vec2 uv, vec2 lightPos) {
  #ifdef MOBILE
  const int STEPS = 12;
  #else
  const int STEPS = 24;
  #endif
  vec2 delta = (lightPos - uv) * uShaftsDensity / float(STEPS);
  vec3 acc = vec3(0.0);
  float t = 1.0;
  for (int i = 0; i < STEPS; i++) {
    vec2 sampleUv = uv + delta * float(i);
    vec3 col = texture2D(map, sampleUv).rgb;
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    if (lum > uShaftsThreshold) {
      acc += col * t;
    }
    t *= uShaftsDecay;
  }
  return acc;
}
#endif

void main() {
  vec3 c = texture2D(uMap, vUv).rgb;

  #ifdef FX_FOCUS
  c = sampleFocus(uMap, vUv, vDepth, uFocus, uBlur);
  #endif

  #ifdef FX_SHAFTS
  vec3 shafts = sampleShafts(uMap, vUv, uLightPos);
  vec3 gold = vec3(1.0, 0.85, 0.45);
  c += shafts * gold * uShaftsWeight * uShaftsIntensity;
  #endif

  gl_FragColor = vec4(mix(c, uFog, (1.0 - vDepth) * uFogAmt), 1.0);
}`;

// ---------- Dust (beat 1) ----------
// GPU-driven drifting points; occlusion comes free from the plane's depth buffer.
const DUST_VERT = `
uniform float uTime;
uniform float uSize;
uniform float uPx;
varying float vAlpha;
void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.15 + position.y * 5.0) * 0.015;
  p.y += cos(uTime * 0.10 + position.x * 5.0) * 0.010;
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = uSize * uPx / -mvPosition.z;
  vAlpha = 1.0;
}`;
const DUST_FRAG = `
uniform vec3 uColor;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - vec2(0.5));
  if (r > 0.5) discard;
  float a = (1.0 - r * 2.0) * vAlpha * 0.35;
  gl_FragColor = vec4(uColor, a);
}`;

// ---------- Mist (beat 2) ----------
// Transparent fbm-noise planes; depthTest hides mist behind relief.
const MIST_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const MIST_FRAG = `
uniform float uTime;
uniform float uOpacity;
uniform vec3 uColor;
uniform float uSpeed;
uniform float uScale;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i + vec2(0.0)), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  vec2 shift = vec2(100.0);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 p = vUv * uScale - vec2(uTime * uSpeed, uTime * uSpeed * 0.6);
  float n = fbm(p);
  float a = smoothstep(0.35, 0.75, n) * uOpacity;
  gl_FragColor = vec4(uColor, a);
}`;

const load = (url) => new Promise((res, rej) => new THREE.TextureLoader().load(url, res, undefined, rej));
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Canvas data-*: depth (url), progress="pin" (reads --p set by GSAP), strength, move, dolly, margin, invert="1",
// fx="focus"|"shafts"|"dust"|"mist", light="x,y" (0-1 across the image, for shafts).
export async function mount(canvas) {
  const img = canvas.parentElement.querySelector('img');
  const [map, depth] = await Promise.all([load(img.currentSrc || img.src), load(canvas.dataset.depth)]);
  depth.generateMipmaps = false;
  depth.minFilter = THREE.LinearFilter;

  const fxs = new Set((canvas.dataset.fx || '').split(/\s+/).filter(Boolean)); // e.g. data-fx="focus mist"
  const has = (name) => fxs.has(name);
  const mobile = matchMedia('(max-width: 767px)').matches;
  const pinned = canvas.dataset.progress === 'pin';
  const strength = Number(canvas.dataset.strength ?? 0.3);
  const move = Number(canvas.dataset.move ?? 0.12) * (mobile ? 0.5 : 1);
  const dolly = Number(canvas.dataset.dolly ?? 0.4);
  const margin = Number(canvas.dataset.margin ?? MARGIN);

  const renderer = createRenderer(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 20);
  const geometry = new THREE.PlaneGeometry(1, 1, 128, 72);

  const baseUniforms = {
    uMap: { value: map },
    uDepth: { value: depth },
    uStrength: { value: strength },
    uInvert: { value: canvas.dataset.invert === '1' ? 1 : 0 },
    uFog: { value: new THREE.Vector3(8 / 255, 17 / 255, 31 / 255) },
    uFogAmt: { value: 0.25 },
  };

  if (has('focus')) {
    baseUniforms.uFocus = { value: Number(canvas.style.getPropertyValue('--focus') || 0.1) };
    baseUniforms.uBlur = { value: Number(canvas.dataset.blur ?? 0.025) };
  }
  if (has('shafts')) {
    baseUniforms.uLightPos = { value: new THREE.Vector2(lightPos[0], lightPos[1]) };
    baseUniforms.uShaftsIntensity = { value: 0.0 };
    baseUniforms.uShaftsThreshold = { value: Number(canvas.dataset.shaftsThreshold ?? 0.55) };
    baseUniforms.uShaftsDecay = { value: Number(canvas.dataset.shaftsDecay ?? 0.92) };
    baseUniforms.uShaftsDensity = { value: Number(canvas.dataset.shaftsDensity ?? 0.6) };
    baseUniforms.uShaftsWeight = { value: Number(canvas.dataset.shaftsWeight ?? 0.15) };
  }

  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: baseUniforms,
    defines,
  });
  const plane = new THREE.Mesh(geometry, material);
  scene.add(plane);

  // ----- Dust -----
  let dust = null;
  if (has('dust')) {
    const count = mobile ? 60 : 150;
    const positions = new Float32Array(count * 3);
    const zRange = strength * 0.5;
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5);
      positions[i * 3 + 1] = (Math.random() - 0.5);
      positions[i * 3 + 2] = (Math.random() - 0.5) * zRange * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.ShaderMaterial({
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: mobile ? 10 : 14 },
        uPx: { value: renderer.getPixelRatio() },
        uColor: { value: new THREE.Color().setHex(0xfff0e0, THREE.LinearSRGBColorSpace) }, // cream; shaders output raw, so skip sRGB→linear
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    });
    dust = new THREE.Points(geo, mat);
    dust.frustumCulled = false;
    scene.add(dust);
  }

  // ----- Mist -----
  const mists = [];
  if (has('mist')) {
    const count = mobile ? 2 : 3;
    const baseColors = [0x9aa8bd, 0xb7c0cf, 0x9aa8bd]; // light blue-gray: mist should lift the picture, not darken it
    for (let i = 0; i < count; i++) {
      const geo = new THREE.PlaneGeometry(1, 1, 64, 64);
      const zDepth = (-0.5 + (i / Math.max(count - 1, 1)) * 1.0) * strength * 0.8;
      const mat = new THREE.ShaderMaterial({
        vertexShader: MIST_VERT,
        fragmentShader: MIST_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0.12 + i * 0.05 },
          uColor: { value: new THREE.Color().setHex(baseColors[i], THREE.LinearSRGBColorSpace) },
          uSpeed: { value: 0.08 + i * 0.04 },
          uScale: { value: 2.0 + i * 1.0 },
        },
        transparent: true,
        depthWrite: false,
        depthTest: true,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.z = zDepth;
      mists.push(mesh);
      scene.add(mesh);
    }
  }

  const progress = () => {
    if (pinned) return clamp01(Number(canvas.style.getPropertyValue('--p')) || 0);
    const r = canvas.parentElement.getBoundingClientRect();
    return clamp01((innerHeight - r.top) / (innerHeight + r.height));
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    pointer.tx = (e.clientX / innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / innerHeight - 0.5) * 2;
  };
  addEventListener('pointermove', onMove, { passive: true });

  const stop = runLoop(canvas, renderer, {
    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const vh = 2 * DIST * Math.tan(THREE.MathUtils.degToRad(FOV) / 2);
      const vw = vh * camera.aspect;
      const ia = map.image.width / map.image.height;
      let ph = vh;
      let pw = vh * ia;
      if (pw < vw) { pw = vw; ph = vw / ia; } // object-fit: cover
      plane.scale.set(pw * margin, ph * margin, 1);
      mists.forEach((m) => m.scale.set(pw * margin, ph * margin, 1));
      dust?.scale.set(pw * margin, ph * margin, 1); // dust fills the whole plane, not a 1×1 square
    },
    frame(t) {
      const p = progress();
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      camera.position.set(
        (p - 0.5) * move * 2 + pointer.x * 0.12 + Math.sin(t * 0.12) * 0.02,
        pointer.y * -0.08 + Math.cos(t * 0.1) * 0.015,
        DIST - p * dolly,
      );
      camera.lookAt(0, 0, 0);

      if (has('focus')) {
        const f = Number(canvas.style.getPropertyValue('--focus'));
        if (!isNaN(f)) material.uniforms.uFocus.value = f;
      }
      if (has('shafts')) {
        const intensity = clamp01(Number(canvas.style.getPropertyValue('--p')) || 0);
        material.uniforms.uShaftsIntensity.value = intensity;
      }
      if (dust) dust.material.uniforms.uTime.value = t;
      mists.forEach((m) => m.material.uniforms.uTime.value = t);

      renderer.render(scene, camera);
    },
  });

  return () => {
    stop();
    removeEventListener('pointermove', onMove);
    geometry.dispose();
    material.dispose();
    if (dust) {
      dust.geometry.dispose();
      dust.material.dispose();
    }
    mists.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    map.dispose();
    depth.dispose();
    renderer.dispose();
  };
}