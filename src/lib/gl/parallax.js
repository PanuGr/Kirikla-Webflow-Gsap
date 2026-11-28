import * as THREE from 'three';
import { createRenderer, runLoop } from './shared.js';

const FOV = 35;
const DIST = 3;
const MARGIN = 1.3; // default plane oversize so camera moves (scroll + pointer) never show an edge; override with data-margin

// Depth map displaces the plane; far pixels fade toward navy for a hazy depth cue.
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
void main() {
  vec3 c = texture2D(uMap, vUv).rgb;
  gl_FragColor = vec4(mix(c, uFog, (1.0 - vDepth) * uFogAmt), 1.0);
}`;

const load = (url) => new Promise((res, rej) => new THREE.TextureLoader().load(url, res, undefined, rej));
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Canvas data-*: depth (url), progress="pin" (reads --p set by GSAP), strength, move, dolly, margin, invert="1".
export async function mount(canvas) {
  const img = canvas.parentElement.querySelector('img');
  const [map, depth] = await Promise.all([load(img.currentSrc || img.src), load(canvas.dataset.depth)]);
  depth.generateMipmaps = false;
  depth.minFilter = THREE.LinearFilter;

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
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uMap: { value: map },
      uDepth: { value: depth },
      uStrength: { value: strength },
      uInvert: { value: canvas.dataset.invert === '1' ? 1 : 0 },
      uFog: { value: new THREE.Vector3(8 / 255, 17 / 255, 31 / 255) },
      uFogAmt: { value: 0.25 },
    },
  });
  const plane = new THREE.Mesh(geometry, material);
  scene.add(plane);

  const progress = () => {
    if (pinned) return clamp01(Number(canvas.style.getPropertyValue('--p')) || 0);
    const r = canvas.parentElement.getBoundingClientRect();
    return clamp01((innerHeight - r.top) / (innerHeight + r.height));
  };

  // Pointer adds the depth cue scroll alone cannot give: near pixels slide more than far ones.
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
      renderer.render(scene, camera);
    },
  });

  return () => {
    stop();
    removeEventListener('pointermove', onMove);
    geometry.dispose();
    material.dispose();
    map.dispose();
    depth.dispose();
    renderer.dispose();
  };
}