import { canRunGL } from './shared.js';

const scenes = {
  parallax: () => import('./parallax.js')
};

// Each canvas starts its scene (and loads three.js) only when it nears the viewport.
if (canRunGL()) {
  const io = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      io.unobserve(target);
      scenes[target.dataset.scene]()
        .then((m) => m.mount(target))
        .catch((e) => console.warn('GL scene failed, DOM fallback stays.', e));
    }
  }, { rootMargin: '300px' });
  document.querySelectorAll('canvas.gl-canvas').forEach((c) => io.observe(c));
}
