# Design Spec — Kirikla Klooster (Cinematic Page)

## Tier: 4 — Canvas UI + GSAP + CSS
**Reason:** one ready-made Canvas UI component (`W-03` `clouds`) covers Beat 4's ambient mist and degrades to a plain background where WebGL2 is missing. No three.js and no `W-04` `peel`: `peel` only renders behind Chromium's experimental html-in-canvas API (`drawElementImage`), has no scroll-progress API, and would have required restructuring the working pinned Beat 3 — dropped 2026-12-04. The signature moment is one CSS/DOM candle (`src/lib/candle.js`); the 3D candle was removed 2026-12-04 to keep a single implementation.

**Weight policy:** Cinematic page — Lean Web / 512KB Club budgets do not apply. Weight is managed by loading strategy (lazy initialization via `IntersectionObserver`, `poster` stills on videos, compressed `.avif` / `.webp`, fallbacks), not by cutting ambition.

## Preset: A2 — Luxury Editorial (adapted for dark monastic theme)
Emotion: **reverence**. Base palette stays navy/cream/gold; preset tokens override where listed.

---

### 1. Color & Shape (→ `src/styles/_variables.scss`)

| Token | Value | Destination |
|-------|-------|-------------|
| accent gold | `#D4AF37` | `$primary` |
| background navy | `#0F1B2E` | `$body-bg` |
| foreground cream | `#F4EDE0` | `$body-color` |
| muted-foreground | `#8A847B` | `$secondary` |
| border subtle | `rgba(244,237,224,.12)` | `$border-color` |
| border strong | `#F4EDE0` | `$card-border-color`, `$input-border-color` |
| radius | `0` everywhere | `$border-radius`, `-sm`, `-lg`, `$btn-border-radius`, `$input-border-radius`, `$card-border-radius` |
| surface | `rgba(8,17,31,.6)` | card glass surface (where used) |

**Contrast rule:** Gold `#D4AF37` as text only on navy/charcoal. On cream it fails AA — use for lines, borders, fills.

---

### 2. Shadows (→ `src/styles/index.scss` `:root`)

| Token | Value |
|-------|-------|
| `--shadow-hero` | `0 8px 32px rgba(0,0,0,.4)` |
| `--shadow-feature` | `0 4px 24px rgba(0,0,0,.3), inset 0 0 0 1px rgba(244,237,224,.06)` |
| `--shadow-card` | `0 2px 8px rgba(0,0,0,.2)` |
| `--shadow-card-hover` | `0 8px 24px rgba(0,0,0,.35)` |
| `--shadow-btn` | `0 4px 16px rgba(212,175,55,.25)` |
| `--shadow-btn-hover` | `0 8px 24px rgba(212,175,55,.4)` |

---

### 3. Buttons (→ `src/styles/_buttons.scss`)

| Token | Value |
|-------|-------|
| weight | `500` (`$btn-font-weight`) |
| padding-x | `2.5rem` (`$btn-padding-x`) |
| primary CTA | `.btn.btn-dark` (navy fill, cream text, gold slide) |
| text style | uppercase, `0.75rem`, `letter-spacing: .2em` |
| transition | `var(--dur-ui)` with `var(--ease)`; no hover lift |
| gold slide | gold layer `translateX(-100%) → 0` on hover, text above it (`.btn-dark::before`) |
| secondary | transparent, 1px cream border; hover fills cream, text inverts (`.btn-outline-light`) |
| focus | `1px` gold ring (`.btn:focus-visible`) |

**Keep** `.btn-primary { color: $black }` — gold needs dark text.

---

### 4. Inputs, Cards, Navbar (→ `src/styles/_variables.scss` / `src/styles/index.scss`)

| Token | Value |
|-------|-------|
| input background | `transparent` |
| input text | `#F4EDE0` |
| input focus border | `$primary` |
| input focus ring | `none` |
| input padding-x | `0` |
| input shape | bottom border only, `height: 3rem` |
| placeholder | Playfair Display italic, `$secondary` |
| card shape | transparent background, top border only (`1px` subtle), padding `2–3rem` |
| card featured | `4px` gold top border |
| navbar dark | text `rgba(244,237,224,.8)`; hover/active `$primary`; brand `#F4EDE0`; brand hover `$primary` |
| navbar toggler border | `rgba(244,237,224,.16)` |

---

### 5. Type (→ `src/styles/_base.scss` / `src/styles/index.scss` `:root`)

| Token | Value |
|-------|-------|
| body font | **Inter 400** |
| heading font | **Playfair Display 400** (300 for contrast, italic for emphasis) |
| `--fs-display` | `clamp(3rem, 9vw, 8rem)` |
| hero line-height | `.9`, tight tracking (`letter-spacing: -0.02em`) |
| section headlines (`h2`) | `clamp(2.5rem, 6vw, 4.5rem)` |
| subsections (`h3`) | `clamp(1.5rem, 3vw, 2.25rem)` |
| body | `1.0625rem`, `line-height: 1.625` |
| label | `0.75rem`, uppercase, `letter-spacing: .25em` |
| micro text | `12px` (`.micro`) — nothing smaller than `0.75rem` |
| drop cap | Playfair, ~`4.5rem`, `line-height: .8`, float left (`.drop-cap::first-letter`) |
| vertical label | `writing-mode: vertical-rl`, desktop only (`.label-vertical`) |
| gold italic word | italic `$primary`, dark sections only (`.em-gold`) |

---

### 6. Texture, Images, Layout (→ `src/styles/index.scss`)

| Token | Value |
|-------|-------|
| paper grain | `--grain-opacity: .025` on `body::after` (fixed, `pointer-events: none`, `aria-hidden`) |
| gridlines | four fixed `1px` lines, `rgba(244,237,224,.12)`, desktop only (`.gridlines`) |
| image default | `grayscale(1)`, aspect-ratio `3/4` or `4/5`, `--shadow-feature` (`.img-editorial`) |
| image reveal | Beat 4 panels: `grayscale(1)` → `grayscale(0)` scrubbed by GSAP timeline; `(hover: hover)` elsewhere |
| decorative line | `1px`, `2rem–3rem` wide, `$primary`, before labels (`.rule`) |
| content width | max `1600px` (`.container-wide`) |
| section padding | `5rem` mobile → `8rem` desktop (Bootstrap `py-*` in markup) |
| grid | 12-col, asymmetric (7/5, 4/4/4), offset starts, bottom-left aligned |
| section rhythm | alternate `bg-body` and `bg-dark-subtle`; `border-top` between |

---

### 7. Motion (→ `src/styles/index.scss` `:root` / `src/styles/_animations.scss`)

| Token | Value |
|-------|-------|
| `--ease` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — never `ease-in`, never `ease-in-out` |
| `--dur-ui` | `500ms` |
| `--dur-color` | `700ms` |
| `--dur-media` | `1800ms` |
| reveal | fade-up, slow; `var(--ease)` replaces `ease-in-out`; `@keyframes fade-in-up` removes `filter: blur(4px)`; `.scroll-animate { animation: fade-in-up var(--dur-ui) var(--ease) both }` inside `@media (prefers-reduced-motion: no-preference)` |
| GSAP durations | map `--dur-ui` → `0.5`, `--dur-color` → `0.7`, `--dur-media` → `1.8` |

---

### 7a. Canvas UI Scene (Tier 4)

| Scene | Tier / ID | Beat | Behavior & Integration | Reduced-Motion / Low-Power Fallback |
|---|---|---|---|---|
| Ambient clouds | Tier 4 / `W-03` (`clouds`) | 4 (Brotherhood) | Atmospheric slow mist layer **behind** the Beat 4 editorial frames (`layer: "background"`, no html-in-canvas needed). Adapted to `#0F1B2E` / slate / gold tokens; text stays on top with AA contrast. Mounted from `src/lib/cinematic.js` on first approach, paused offscreen by the component itself. | `gsap.matchMedia()` `(prefers-reduced-motion: no-preference)` + `hardwareConcurrency > 2` guard, or no WebGL2 → the canvas never mounts and the plain navy section background remains. Lower `quality` under 768 px. |

Shared rules:
- Video (`beat2.mp4`, `beat3.mp4`) replaces depth-map parallax on Beats 2 and 3. The depth-map parallax scene is deleted.
- Beat 5 is one CSS/DOM candle: no WebGL, no canvas.
- Beat 6 (Ask) has zero motion (`C-20` hover/focus feedback only).
- All `<canvas>` layers carry `aria-hidden="true"` and `pointer-events: none`; real HTML text stays in the DOM with `--scrim` over media.

---

### 8. Adaptations (Required)

1. **Grayscale→color**: Beat 4 scrubs via GSAP timeline; keep `(hover: hover)` elsewhere.
2. **Gold `#D4AF37`**: text only on navy/charcoal (lines/borders/fills on light surfaces).
3. **Gold italic words**: dark sections only (`.em-gold`).
4. **Vertical labels & gridlines**: desktop only (`@media (min-width: 992px)`).
5. **Reduced motion**: keep color changes, drop scale, slide, video autoplay motion and the clouds canvas.
6. **No hover lift on buttons** — gold slide only.
7. **Scrim over media**: `--scrim: linear-gradient(rgba(8,17,31,.7), rgba(8,17,31,.3))`.
8. **Scene height**: `100svh` (never `100vh`).
9. **Fallback**: every beat reads as complete static HTML with its still/`poster` when JS, WebGL or video is unavailable, and with reduced motion on. Beat 5 shows the candle pre-lit.
10. **Cursor**: never hidden or replaced.

---

### 9. Assets (Phase 5 Asset Gate)

**Style lock:** Deep navy shadows (`#0F1B2E`), warm gold highlights (`#D4AF37`), muted cream midtones (`#F4EDE0`), film grain overlay via `body::after` (`--grain-opacity: .025`). No obvious stock faces.

| Beat | Asset | Type | W×H | Source | File | VMC Status |
|---|---|---|---|---|---|---|
| 1 | `banner-2700` | Hero still, desktop `<source>` | 2775×4031 | Repo | `public/banner-2700.avif` | `VMC: declined by user` |
| 1 | `banner-887` | Hero still, mobile + `<img>` src | 887×1289 | Repo | `public/banner-887.avif` | `VMC: declined by user` |
| 2 | `beat2` forest | 10 s loop (`C-15`) | 640×360 | User | `public/beat2.mp4` | `VMC: declined by user` |
| 2 | `beat2-forest-mist` | Poster / fallback still | 1800×1200 | Repo | `public/beat2-forest-mist.webp` | `VMC: declined by user` |
| 3 | `beat3` church | 10 s video, scroll-scrubbed (`G-02`) | 640×360 | User | `public/beat3.mp4` | `VMC: declined by user` |
| 3 | `beat3-monastery-chapel` | Poster / fallback still | 1800×1200 | Repo | `public/beat3-monastery-chapel.webp` | `VMC: declined by user` |
| 4a | Icons & candles | Editorial still | 1000×1498 | Repo | `public/beat4a-icons-candles.webp` | `VMC: declined by user` |
| 4b | Hands at work | Editorial still | 1000×1500 | Repo | `public/beat4b-hands-candle.webp` | `VMC: declined by user` |
| 4c | Dawn mist | Editorial still | 1500×1125 | Repo | `public/beat4c-dawn-misty.webp` | `VMC: declined by user` |
| 5 | Lit candle reference | **Not used on the page** — Beat 5 is the CSS candle | 1000×1500 | Repo | `public/beat5-candle-lit.webp` | `VMC: declined by user` |
| — | Depth maps | **Not used** — video replaces parallax on Beats 2–3 | same as stills | User | `public/depth/*.webp` | `VMC: declined by user` |

**Verification notes:**
- Every `<img>` and `<video>` declares `width`/`height`; videos also carry a `poster`.
- Videos are `muted playsinline`, no controls, no audio output. Beat 2 loops only while visible; Beat 3 is scrubbed by the pinned timeline.
- `beat2.mp4` / `beat3.mp4` are not all-keyframe encoded, so Beat 3 seeks with `currentTime` instead of an all-keyframe scrub asset.
- Beat 4 panel dimensions were corrected to the real intrinsic sizes (`1000×1498`, `1000×1500`, `1500×1125`).

---

### 10. File Map (built state)

| File | State | What it does |
|---|---|---|
| `src/pages/index.astro` | Built | Beat 1: portrait hero, `fetchpriority="high"`, no WebGL. Beat 2: `<video poster="/beat2-forest-mist.webp">` (`beat2.mp4`, loops while visible). Beat 3: `<video poster="/beat3-monastery-chapel.webp">` (`beat3.mp4`, scrubbed by the pinned timeline). Beat 4: `W-03` canvas + three lazy stills with real dimensions. Beat 5: CSS candle only (`#cs-candle` drag proxy, `#candle-btn`, status message, `.scene-candle` light pool). Beat 6 + `#about` unchanged. |
| `src/lib/cinematic.js` | Built | `G-10` hero letters, Beat 2 words, video loop visibility, `G-01` pinned turn with `G-02` scrub, Beat 4 pin + grayscale→color, and the `W-03` clouds mount (IntersectionObserver, reduced-motion + low-power guard). All inside `gsap.matchMedia()`. |
| `src/lib/candle.js` | Built | The only candle: Draggable + Inertia drag, drop target, tap/keyboard button, flame flicker, embers, vignette; arrives pre-lit under reduced motion. |
| `src/components/clouds.ts` | Built | Canvas UI `W-03` component, used as-is with adapted colors/quality. |
| `src/components/peel.ts` | Unused | `W-04` `peel`, dropped from the build (see Tier note). Left on disk, never imported. |
| `src/styles/index.scss` | Built | Adds `#brotherhood` stacking + `.beat-clouds`, keeps `.cs-*` candle rules; `.gl-*` canvas rules removed. |
| `src/styles/_hero.scss` | Built | `.scene-candle` uses `background-image` over `bg-dark` and a softer radial scrim that keeps the light pool. |
| `src/lib/gl/*` | Removed | `parallax.js`, `shared.js`, `index.js`, `candle3d.js` deleted. |