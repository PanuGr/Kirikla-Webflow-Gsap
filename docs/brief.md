# Cinematic Page Brief & State Transfer: Kirikla Monastery

## 1. Current Status
| Metric | Value |
| --- | --- |
| **Last Completed Phase** | Phase 7 — Gates (automated checks green; manual device checks open) |
| **Current Project Mode** | Build → Review |
| **Last Active Model** | DeepSeek V4.1 Flash Free |

---

## 2. Immutable Decisions Made
*(List definitive choices that the incoming model must NOT change or re-ask)*
- **Target Audience:** Orthodox pilgrims and visitors
- **Primary Goal:** Guide pilgrims and visitors through Kirikla Monastery's living story into supporting the brotherhood
- **Core Visual Style:** Preset A2 — Luxury Editorial (adapted for dark monastic palette: `#0F1B2E` navy, `#F4EDE0` cream, `#D4AF37` gold accents, Playfair Display + Inter, `0` radius, slow motion)
- **Emotion:** Reverence
- **Most-Wanted-Action (MWA):** Donate / Support the Brotherhood
- **Tier:** Tier 4 — Canvas UI (`W-03` `clouds`) + GSAP + CSS. No three.js.
- **Signature Moment:** Beat 5 — The Candle. One CSS/DOM candle (`src/lib/candle.js`): drag it onto the stand (or press the button) and it stays lit. Proof line: *two brothers, one lit candle, 40 km from Tallinn.*
- **Existing Copy Source:** `docs/copy-cinematic.md` and `#about` in `src/pages/index.astro` (verified against `https://kirikla.webflow.io/`)
- **Organic Search:** Yes — the full unused copy stays in `#about` below the final beat as plain, unanimated HTML
- **Asset Policy:** All stills, depth maps and videos in `public/` are used as supplied (`VMC: declined by user`). No asset may be swapped or generated without a new Phase 5 gate.
- **2026-12-04 — `W-04` `peel` dropped:** it only renders behind Chromium's experimental html-in-canvas API and has no scroll-progress API, so it cannot drive a scroll-based Beat 2→3 transition. Beat 3 keeps the `G-01` pinned turn. `src/components/peel.ts` stays on disk, unused.
- **2026-12-04 — 3D candle removed:** `candle3d.js` duplicated the DOM candle's flame/ember logic and needed a hidden drag proxy. One implementation now: the CSS/DOM candle. Today's tier note above supersedes the earlier "Tier 4 + three.js" line.

---

## 3. Current File Registry & Manifest
*(Tracks what has actually been written to disk so far)*
- [x] `docs/brief.md` — Built
- [x] `docs/copy-cinematic.md` — Built (storyboard, copy, reduced-motion variant, touch table, supporting text)
- [x] `docs/design.md` — Built (tokens, Canvas UI scene, assets with real names/dimensions, file map)
- [x] `docs/motion-accessibility-review.md` — Built (what was verified, what is still manual)
- [x] `src/pages/index.astro` — Built (6 beats + supporting text)
- [x] `src/lib/cinematic.js` — Built (GSAP beats + clouds mount)
- [x] `src/lib/candle.js` — Built (the only candle)
- [x] `src/components/clouds.ts` — Built (`W-03`)
- [x] `src/styles/index.scss`, `_hero.scss` — Built
- [ ] `src/components/peel.ts` — Unused (`W-04`, dropped)
- [ ] `src/lib/gl/*` — Removed (parallax, shared, index, candle3d)
- [ ] Manual device/browser checks — Pending (see review doc)

---

## 4. Immediate Next Steps for the Incoming Model
1. Run the manual checks left in `docs/motion-accessibility-review.md` on a real mid-range phone (touch drag, 200% zoom, reduced motion toggled while open).
2. If the DevTools issue "Lazy-loaded images should have explicit dimensions" matters, resolve it in `src/styles/index.scss` (`.img-editorial` `max-height` + `height:auto`); every `<img>` already carries `width`/`height`.
3. Decide whether to delete `src/components/peel.ts` or keep it as archive; it is not imported anywhere.
