# Copy — Cinematic Page: Kirikla Klooster

## Storyboard (Tier 4 — copy lines filled)

| # | Beat | Intent | Media | Motion (Catalog ID) | Copy line | Exit |
|---|---|---|---|---|---|---|
| 1 | Arrival | Hook + promise | `banner-2700.avif` (portrait hero still) | `C-14` (scale 1.04→1.00 slow zoom) + `G-10` (`SplitText` letters) + `C-03` (grain + scrim). | **Kirikla Klooster** — The only Orthodox men's monastery in Estonia. | Scroll hint |
| 2 | Absence | Name the loss | `beat2.mp4` (forest video; `beat2-forest-mist.webp` poster/fallback) | `C-15` (`muted loop playsinline` + `poster`) + `C-10` (fade-up headline). | For a century, Estonia's monks had *no home* of their own. | Hard cut to navy |
| 3 | Turn | The founding | `beat3.mp4` (church video; `beat3-monastery-chapel.webp` poster/fallback) | `G-01` (pinned 4-year scrub + gold line fill + gold light wash) + `G-02` (scroll-scrubbed `beat3.mp4`). No Canvas UI on this beat. | 1991 → 2026 timeline (below) | Scroll out |
| 4 | Brotherhood | Proof | Three `.webp` stills (`beat4a`, `beat4b`, `beat4c`) | `C-12` (sticky 3-panel cross-fade, grayscale→color scrubbed by timeline) + **`W-03` (`clouds`)** subtle ambient mist layer behind editorial frames. | Prayer. Work. Rest. Two brothers, and room for more. | Scroll out |
| 5 | Candle | **Signature moment** | CSS/DOM candle (`.cs-*`) + `.scene-candle` light pool | `C-16`-style CSS candle + GSAP `Draggable` (`src/lib/candle.js`): gold stand, wax body, flame + glow, embers, vignette. One implementation, no canvas. | Light a candle for the brotherhood. | Scroll out |
| 6 | Ask | Release, one CTA | Plain navy | **None.** `C-20` hover/focus feedback on the CTA button only (gold slide). No 3D, no Canvas UI. | Support the brotherhood. Every gift builds the monastery. | End |

### Beat 3 timeline copy

| Year | Notice |
|---|---|
| 1991 | Estonia regains independence. The monastery remains on the Russian side of the border. |
| 2024 | The new Bishop of Haapsalu, a monk of Mount Athos, expresses his wish to establish a men's monastery. |
| 2025 | Kirikla Monastery is founded. |
| 2026 | A home is given to the brotherhood, forty kilometres from Tallinn. |

---

## Signature Moment

**The candle.** The visitor lights a candle themselves and it stays lit: the one physical act on the page, standing in for the donation that keeps two monks and a half-built monastery alive. Proof line: *two brothers, one lit candle, 40 km from Tallinn.* One CSS/DOM candle (`src/lib/candle.js`): gold stand, wax body, flickering flame, embers and a vignette that darkens the room around it. The `W-03` clouds are atmosphere and pacing, not a second signature moment.

---

## Reduced-Motion Variant

No pinning, no scrub, no pan, no clouds canvas. Beat 1 shows `banner-2700.avif` and headline at rest. Beat 2 shows `beat2-forest-mist.webp` (poster still) and full headline. Beat 3 becomes a stacked list of the four years with notices over `beat3-monastery-chapel.webp` and the full gold line. Beat 4 becomes three stacked editorial stills (`beat4a`, `beat4b`, `beat4c`) with full text. Beat 5: the candle arrives already lit on the stand, vignette in place, message *Your light burns for the brotherhood*. Beat 6 unchanged. Still reads as a complete story.

---

## Mobile / Touch & Fallback Notes (Catalog 4.1.1)

| ID | Beat | Touch behavior | Fallback (reduced motion / low-power / unsupported) |
|---|---|---|---|
| `C-03` | All | Static grain + scrim (`pointer-events: none`, `aria-hidden`). | Static gradient/scrim. |
| `C-14` | 1 | Native scroll zoom. | Static `banner-2700.avif` at scale `1.00`. |
| `G-10` | 1 | Same reveal on load; `aria-label` on parent. | Headline visible immediately at rest. |
| `C-15` | 2 | `muted playsinline` native playback; poster shown immediately. | `beat2-forest-mist.webp` poster still. |
| `C-10` | 2 | Native scroll trigger. | Visible by default. |
| `G-01` | 3 | Under 768 px, pinned timeline collapses to stacked full-width blocks + `.webp` still. | Stacked 4-year list with full gold rule. |
| `G-02` | 3 | `muted playsinline`; poster until the pinned timeline seeks. | `beat3-monastery-chapel.webp` poster + static text. |
| `C-12` | 4 | Under 768 px, sticky panels collapse to stacked full-width editorial stills. | Three stacked stills in color/grayscale with full text. |
| `W-03` (`clouds`) | 4 | Lower quality on mobile; never captures pointer events. | Reduced motion, low-power or no WebGL2 → canvas never mounts, navy background stays. |
| `candle.js` | 5 | Pointer/touch drag + visible **"Light the candle"** tap/keyboard button; drag is the same on touch (no hover needed). | Reduced motion: candle arrives pre-lit, no flicker animation; JS off: prompt + button remain visible. |
| `C-20` | 6 | `:active` press feedback; no hover-only info. | Standard button state; gold slide disabled on reduced motion. |

---

## Supporting text

Plain section below the story (`#about` in `src/pages/index.astro`), no animation. Real HTML for indexing.

**About the monastery.** Kirikla Monastery was founded in 2025 under the guidance of Bishop Damaskinos of Haapsalu, a member of the brotherhood of Xenophontos Monastery on Mount Athos. The monastery is home to a small brotherhood of monks who have dedicated their lives to prayer and service to God. Visitors, pilgrims, and friends of the monastery are always welcome.

**Our history.**
- For centuries, the Petseri (Pskov-Pechory) Monastery served as the spiritual center of Estonia's Orthodox Christians. After independence, the monastery remained on the Russian side of the border, and monastic life within the Estonian Orthodox Church came to an end.
- In 2024, Hieromonk Damaskinos, a member of the brotherhood of Xenophontos Monastery on Mount Athos, was elected Bishop of Haapsalu, bringing with him a deep wish to establish a men's monastery and carry the spiritual tradition of Mount Athos to Estonia.
- In 2026, entrepreneur Urmas Sõõrumaa's generosity gave the brotherhood a home: a property in Kirikla, Harju County, 40 kilometres from Tallinn. Until construction is complete, the brotherhood lives temporarily at the nearby Üiso Farm, which now houses the monastery chapel and living quarters.
- In 2025, the first monk of the brotherhood, Father Paisios, was tonsured, ordained to the diaconate in 2026. A second brother has since joined as a novice.
- *We pray that God will bless the growth of this young brotherhood and bring the monastery to completion.*

**Life at the monastery.** In a monastery, the day is divided into three parts: prayer, work, and rest. Kirikla Monastery is coenobitic, a communal life where no one holds private property, and the monastery provides for all. The brotherhood is like a family: bound by mutual love, obedience, and a shared calling that traces its roots to Mount Athos.

**Visiting.** Monasteries are places of spiritual retreat. You are welcome to come and see the chapel, enjoy the surroundings, or simply rest for a while. The monastery does not yet have regular opening hours, but we are always glad to welcome visitors by prior arrangement.

**Supporting the brotherhood.** Since the monks give up their possessions and dedicate their entire lives to serving God, donations are essential to covering the daily needs of the monastery. Kirikla Monastery also has major construction projects ahead that will require significant funds. We are grateful for every donation, whether large or small.
- Estonian bank details — beneficiary: Eesti Apostlik-Õigeusu Kiriku Püha Mäe Isade Püha Klooster Kiriklas
- For donors in the United States: donate through "Friends of Lintuvuori Co." (tax-exempt in the USA), supporting monastic life and Athonite spirituality in Finland and Estonia.