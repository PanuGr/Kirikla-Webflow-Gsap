import * as THREE from 'three';

// No WebGL, reduced motion or weak device → caller keeps the DOM version.
export function canRunGL() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if ((navigator.hardwareConcurrency ?? 8) <= 2 || (navigator.deviceMemory ?? 8) <= 2) return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function createRenderer(canvas, alpha = false) {
  const r = new THREE.WebGLRenderer({ canvas, alpha, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, matchMedia('(max-width: 767px)').matches ? 1.5 : 2));
  return r;
}

// Renders only while the canvas is on screen. Returns a stop fn.
export function runLoop(canvas, renderer, { resize, frame, ready }) {
  const t0 = performance.now();
  let raf = 0;
  let first = true;

  const size = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    resize(w, h);
  };
  const loop = (now) => {
    frame((now - t0) / 1000);
    if (first) { first = false; canvas.style.opacity = '1'; ready?.(); } // fades in over the DOM version
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) raf = requestAnimationFrame(loop);
    else if (!e.isIntersecting) { cancelAnimationFrame(raf); raf = 0; }
  });
  const ro = new ResizeObserver(size);

  size();
  io.observe(canvas);
  ro.observe(canvas);
  return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
}