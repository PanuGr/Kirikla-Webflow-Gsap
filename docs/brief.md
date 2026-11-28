# Cinematic Page Brief & State Transfer: Kirikla Klooster

## 1. Current Status

| Metric | Value |
| --- | --- |
| **Last Completed Phase** | Phase 6 — Build (Tier 3: GL parallax + 3D candle) |
| **Current Project Mode** | Tier 3 built, verified in the browser, then a visibility fix pass (pointer parallax, candle normals/lighting, no photo behind the candle) |
| **Last Active Model** | Claude Sonnet 5.5 / DeepSeek V4.1 Flash |
| **Phase 7 Gates** | `npm run check` 0 errors / 0 warnings; `npm run build` passes (single >500 kB chunk warning from three.js). |

---

## 2. Immutable Decisions Made

- **Target Audience:** Orthodox faithful in Estonia and beyond
- **Primary Goal (MWA):** Donate (single CTA)
- **Core Visual Style:** Luxury Editorial preset (A2), adapted for dark monastic theme — navy/cream/gold, Playfair Display + Inter, zero radius, paper grain, gridlines
- **Emotion:** Reverence
- **Tier:** 3 — three.js + GSAP (changed from 2 on user request; Tier 2 features stay)
- **Weight policy:** no page-weight budget on this page (Lean Web / 512KB Club do not apply); manage weight by loading strategy only
- **Signature Moment:** the candle (one only; depth-parallax scenes are atmosphere)
- **Scene Count:** 6 beats
- **Organic Search:** No — showcase only, thin content accepted; supporting text kept anyway
- **Existing Copy:** Mapped to beats in `docs/copy-cinematic.md`; beat 3 is a 1991/2024/2025/2026 timeline
- **Assets:** Repo hero banner + 6 graded Unsplash stills in `public/` (converted to resized WebP by user); depth maps made by user (Depth Anything, 8-bit) in `public/depth/`; candle is procedural; no glTF
- **Skill:** `cinematic-page` SKILL.md edited to lift Tier 3 scope limits (copy in user's hands to install)

---

## 3. Current File Registry & Manifest

- [x] `docs/design.md` — **Updated for Tier 3**
- [x] `docs/copy-cinematic.md` — **Updated** (built behavior + T3 layer + supporting text)
- [x] `docs/motion-accessibility-review.md` — **Updated** (Tier 3 checks added)
- [x] `src/styles/_variables.scss`, `_base.scss`, `_buttons.scss`, `_animations.scss`, `_hero.scss`, `index.scss` — **Built**
- [x] `src/pages/index.astro` — **Built**
- [x] `src/layouts/Layout.astro` — **Built**
- [x] `src/lib/cinematic.js` — **Built** (beats 1–4)
- [x] `src/lib/candle.js` — **Built** (DOM candle; to become fallback + drag proxy)
- [x] `astro.config.mjs` — **Built**
- [x] `src/lib/gl/shared.js` — **Built**
- [x] `src/lib/gl/parallax.js` — **Built** (scroll progress + pointer offset)
- [x] `src/lib/gl/candle3d.js` — **Built** (bottom-up lathe, key light, point-light ignition)
- [x] `src/lib/gl/index.js` — **Built** (IntersectionObserver + dynamic import)
- [x] `three` in `package.json` — **Installed**
- Removed: `reveal.js`, `parallax.js`, `tilt3d.js`, `public/circle-*.svg`; beat 5 no longer uses a photo
- Open: `public/beat5-candle-lit.webp` and its depth map are now unused (kept as source assets)

---

## 4. Open Items

- Phase 7 gates re-run after Tier 3 build.

---

## Summary

Six beats: Arrival → Absence → Turn (pinned years) → Brotherhood (sticky cross-fade) → Candle (signature drag) → Ask (single donate CTA). Tier 2 is built. Next: Tier 3 WebGL: depth-parallax on beats 2–3 (user-made Depth Anything maps) and beat 5 (lit procedural 3D candle), each with a DOM fallback.
