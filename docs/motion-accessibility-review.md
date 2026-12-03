# Motion/accessibility review checklist

## Changes in this patch (Tier 2 build, done)
- Reveal and pin animations gated by `prefers-reduced-motion: no-preference` and `gsap.matchMedia()` teardown.
- Beat 1 letters and beat 2 words use SplitText with `autoSplit`; content visible without motion or JS.
- Beat 3 pin: four years, progress line, image zoom and light wash share one scrubbed timeline, ≥ 768 px only.
- Beat 4 pin: panel cross-fade with grayscale→color, ≥ 768 px only; panel images are progressive enhancement.
- Candle: DOM version with Draggable + Inertia, tap/keyboard button, arrives lit under reduced motion, embers and vignette on ignite. CTA pulse removed.
- Custom cursor removed (gate: cursor never hidden or replaced).

## Tier 4 additions (built, 2026-12-04)
- `W-03` clouds (Beat 4) mounts inside `gsap.matchMedia()` `(prefers-reduced-motion: no-preference)` with a `hardwareConcurrency > 2` guard; without WebGL2 `createClouds` returns null and the navy background stays. Canvas is `aria-hidden`, `pointer-events: none`, paused by the component offscreen.
- Depth-parallax scenes and the 3D candle were removed: Beats 2–3 use video, Beat 5 is one CSS/DOM candle.
- `W-04` peel dropped (needs Chromium html-in-canvas; no scroll-progress API). `src/components/peel.ts` is unused.
- Beat 6: no canvas, no motion.

## Verified in this build
- [x] `npm run check` — 0 errors
- [x] `npm run build` (PurgeCSS on) — passes
- [x] reduced motion on: no pins, no clouds mount, candle arrives pre-lit, page height drops from ~10700 to ~6400 px (full story still readable)
- [x] production candle: draggable + button ignite, flame/embers/vignette, no console errors
- [x] production Beat 4: clouds render behind panels, text crisp over the mist

## Still verify manually
- [ ] keyboard-only: skip link, candle button, donate button, dialog focus and Escape
- [ ] toggle reduced motion while page is open
- [ ] mobile viewport and touch drag/button
- [ ] 200% zoom and narrow widths
- [ ] JavaScript disabled: all story content visible
- [ ] scroll back and forth through pin and panel beats
- [ ] WebGL disabled in browser flags: plain background on Beat 4, no console errors
- [ ] real mid-range phone: frame rate, heat
