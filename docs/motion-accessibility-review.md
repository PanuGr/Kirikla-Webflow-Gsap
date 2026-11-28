# Motion/accessibility review checklist

## Changes in this patch (Tier 2 build, done)
- Reveal and pin animations gated by `prefers-reduced-motion: no-preference` and `gsap.matchMedia()` teardown.
- Beat 1 letters and beat 2 words use SplitText with `autoSplit`; content visible without motion or JS.
- Beat 3 pin: four years, progress line, image zoom and light wash share one scrubbed timeline, ≥ 768 px only.
- Beat 4 pin: panel cross-fade with grayscale→color, ≥ 768 px only; panel images are progressive enhancement.
- Candle: DOM version with Draggable + Inertia, tap/keyboard button, arrives lit under reduced motion, embers and vignette on ignite. CTA pulse removed.
- Custom cursor removed (gate: cursor never hidden or replaced).

## Tier 3 additions (planned, not built)
- Depth-parallax scenes (beats 2, 3) and 3D candle (beat 5) never initialize under `prefers-reduced-motion: reduce`.
- Fallback DOM versions stay in the page and hide only after first GL frame.
- Canvas `aria-hidden="true"`, `pointer-events: none`; drag input stays on DOM proxy.
- Pause rendering offscreen; dispose everything on teardown.
- Low-power / no-WebGL / shader failure → DOM version, no error visible to the visitor.
- Beat 6: no canvas, no motion.

## Verify manually before merge
- [ ] `npm run check`
- [ ] `npm run build` (PurgeCSS on)
- [ ] keyboard-only: skip link, candle button, donate button, dialog focus and Escape
- [ ] reduced motion: static candle, no pins/reveals/looping motion, no canvas in DOM activity
- [ ] toggle reduced motion while page is open
- [ ] mobile viewport and touch drag/button
- [ ] 200% zoom and narrow widths
- [ ] JavaScript disabled: all story content visible
- [ ] scroll back and forth through pin and panel beats
- [ ] WebGL disabled in browser flags: fallback shows, no console errors
- [ ] real mid-range phone: frame rate, heat, DPR cap, bail-out
- [ ] resize and orientation change with canvases active
- [ ] navigate away and back (view transitions): no leaked renderers
