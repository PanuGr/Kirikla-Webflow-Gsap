# Cinematic Page Brief & State Transfer: Kirikla Klooster

## 1. Current Status

| Metric | Value |
| --- | --- |
| **Last Completed Phase** | Phase 6 — Build (Tier 2 complete, with extras on beats 1, 2, 3, 5) |
| **Current Project Mode** | Upgrading to Tier 3 — docs updated, 3D not yet built |
| **Last Active Model** | Claude Sonnet 5.5 |
| **Phase 7 Gates** | Need re-run. Earlier "all pass" predates the Tier 2 rework (beat 3 years, split text, vignette, embers) and was not re-verified with build/check. |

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
- [ ] `src/lib/gl/shared.js` — **Planned**
- [ ] `src/lib/gl/parallax.js` — **Planned**
- [ ] `src/lib/gl/candle3d.js` — **Planned**
- [ ] `src/lib/gl/index.js` — **Planned**
- [ ] `three` in `package.json` — **Planned**
- Removed: `reveal.js`, `parallax.js`, `tilt3d.js`, `public/circle-*.svg`
- Pending user actions: copy built files into repo; replace guessed image `width`/`height`; compress images; run `npm run check` and `npm run build`

---

## 4. Open Items

- Tier 3 open decisions listed in `docs/design.md` §11 (full 3D candle vs flame-only, bloom, depth parallax on beats 1 and 4).
- Depth map naming/location and polarity to confirm; update image `src` extensions in `index.astro`.
- Phase 7 gates re-run after Tier 3 build.
- `docs/brief.md` format follows the previous version; `_shared/brief-protocol.md` was not available to check it.

---

## Summary

Six beats: Arrival → Absence → Turn (pinned years) → Brotherhood (sticky cross-fade) → Candle (signature drag) → Ask (single donate CTA). Tier 2 is built. Next: Tier 3 WebGL: depth-parallax on beats 2–3 (user-made Depth Anything maps) and beat 5 (lit procedural 3D candle), each with a DOM fallback.
