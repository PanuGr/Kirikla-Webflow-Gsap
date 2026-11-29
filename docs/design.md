# Design Spec — Kirikla Klooster (Cinematic Page)

## Tier: 3 — three.js + GSAP
**Reason:** Tier 2 (built) covers pinning, sticky cross-fade panels and scroll-synced drag state. Tier 3 adds real WebGL: depth-parallax photo scenes (beats 2 and 3) and a lit 3D candle (beat 5). GSAP stays the director (pin, scrub, timelines); three.js is the renderer only.

**Weight policy:** cinematic page, so no page-weight budget (Lean Web / 512KB Club do not apply). Weight is managed by loading strategy (lazy init, compressed assets, posters, fallbacks), never by cutting ambition.

## Preset: A2 — Luxury Editorial (adapted for dark monastic theme)
Emotion: **reverence**. Base palette stays navy/cream/gold; preset tokens override where listed.

---

### 1. Color & Shape (→ `_variables.scss`)

| Token | Value | Destination |
|-------|-------|-------------|
| accent gold | `#D4AF37` | `$primary` (was `#C9A227`) |
| background navy | `#0F1B2E` | `$body-bg` (kept) |
| foreground cream | `#F4EDE0` | `$body-color` (kept) |
| muted-foreground | `#8A847B` | `$secondary` (was `#1A2B45`) |
| border subtle | `rgba(244,237,224,.12)` | `$border-color` |
| border strong | `#F4EDE0` | `$card-border-color`, `$input-border-color` |
| radius | `0` everywhere | `$border-radius`, `-sm`, `-lg`, `$btn-border-radius`, `$input-border-radius`, `$card-border-radius` |
| surface | `rgba(8,17,31,.6)` | `$secondary` for cards (transparent glass) |

**Note:** Gold `#D4AF37` as text only on navy/charcoal. On cream it fails AA — use for lines, borders, fills.

---

### 2. Shadows (→ `index.scss` `:root`)

| Token | Value |
|-------|-------|
| `--shadow-hero` | `0 8px 32px rgba(0,0,0,.4)` |
| `--shadow-feature` | `0 4px 24px rgba(0,0,0,.3), inset 0 0 0 1px rgba(244,237,224,.06)` |
| `--shadow-card` | `0 2px 8px rgba(0,0,0,.2)` |
| `--shadow-card-hover` | `0 8px 24px rgba(0,0,0,.35)` |
| `--shadow-btn` | `0 4px 16px rgba(212,175,55,.25)` |
| `--shadow-btn-hover` | `0 8px 24px rgba(212,175,55,.4)` |

---

### 3. Buttons (→ `_buttons.scss`)

| Token | Value |
|-------|-------|
| weight | `500` (`$btn-font-weight`) |
| padding-x | `2.5rem` (`$btn-padding-x`) |
| primary CTA | `.btn.btn-dark` (navy fill, cream text, gold slide) |
| text style | uppercase, `0.75rem`, `letter-spacing: .2em` |
| transition | `var(--dur-ui)` with `var(--ease)`; remove hover lift |
| gold slide | gold layer `translateX(-100%) → 0` on hover, text above it (`.btn-dark::before`) |
| secondary | transparent, 1px cream border; hover fills cream, text inverts (`.btn-outline-light`) |
| focus | `1px` gold ring |

**Keep** `.btn-primary { color: $black }` — gold needs dark text.

---

### 4. Inputs, Cards, Navbar (→ `_variables.scss` / `index.scss`)

| Token | Value |
|-------|-------|
| input background | `transparent` |
| input text | `#F4EDE0` |
| input focus border | `$primary` |
| input focus ring | `none` |
| input padding-x | `0` |
| input shape | bottom border only, `height: 3rem` |
| placeholder | Playfair Display italic, `$secondary` |
| card shape | transparent background, top border only (1px subtle), padding 2–3rem |
| card featured | `4px` gold top border |
| navbar dark | text `rgba(244,237,224,.8)`; hover/active `$primary`; brand `#F4EDE0`; brand hover `$primary` |
| navbar toggler border | `rgba(244,237,224,.16)` |

---

### 5. Type (→ `_base.scss` / `index.scss` `:root`)

| Token | Value |
|-------|-------|
| body font | **Inter 400** (replaces Verdana) |
| heading font | **Playfair Display 400** (300 for contrast, italic for emphasis) — replaces Fraunces |
| `--fs-display` | `clamp(3rem, 9vw, 8rem)` |
| hero line-height | `.9`, tight tracking (`letter-spacing: -0.02em`) |
| section headlines (h2) | `clamp(2.5rem, 6vw, 4.5rem)` |
| subsections (h3) | `clamp(1.5rem, 3vw, 2.25rem)` |
| body | `1.0625rem`, `line-height: 1.625` |
| label | `0.75rem`, uppercase, `letter-spacing: .25em` |
| micro text | `12px` (`.micro`) |
| drop cap | Playfair, ~4.5rem, `line-height: .8`, float left (`.drop-cap::first-letter`) |
| vertical label | `writing-mode: vertical-rl`, desktop only (`.label-vertical`) |
| gold italic word | italic `$primary`, dark sections only (`.em-gold`) |

---

### 6. Texture, Images, Layout (→ `index.scss`)

| Token | Value |
|-------|-------|
| paper grain | `--grain-opacity: .025` on `body::after` (fixed, pointer-events: none) |
| gridlines | four fixed `1px` lines, `rgba(244,237,224,.12)`, desktop only (`.gridlines`) |
| image default | `grayscale(1)`, aspect-ratio `3/4` or `4/5`, `--shadow-feature` (`.img-editorial`) |
| image reveal | beat 4 panels: `grayscale(1)` → `grayscale(0)` scrubbed by the GSAP pinned timeline (pinned panels break `view()` timelines) |
| decorative line | `1px`, `2rem–3rem` wide, `$primary`, before labels (`.rule`) |
| content width | max `1600px` (`.container-wide`) |
| section padding | `5rem` mobile → `8rem` desktop (Bootstrap `py-*` in markup) |
| grid | 12-col, asymmetric (7/5, 4/4/4), offset starts, bottom-left aligned |
| section rhythm | alternate `bg-body` and `bg-dark-subtle`; `border-top` between |

---

### 7. Motion (→ `index.scss` `:root` / `_animations.scss`)

| Token | Value |
|-------|-------|
| `--ease` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — never `ease-in`, never `ease-in-out` |
| `--dur-ui` | `500ms` |
| `--dur-color` | `700ms` |
| `--dur-media` | `1800ms` |
| reveal | fade-up, slow; `var(--ease)` replaces `ease-in-out`; `@keyframes fade-in-up` removes `filter: blur(4px)`; `.scroll-animate { animation: fade-in-up var(--dur-ui) var(--ease) both }` |
| GSAP default ease | map to `--ease` via `gsap.defaults({ ease: "var(--ease)" })` or CustomEase equivalent |
| GSAP durations | map `--dur-ui` → `0.5`, `--dur-color` → `0.7`, `--dur-media` → `1.8` |

---

### 7a. 3D scenes (Tier 3)

| Scene | Beat | What it is | Fallback |
|-------|------|-----------|----------|
| Depth parallax | 2, 3 (optional 1, 4) | The photo is a subdivided plane displaced by its depth map; the camera moves through it (slow dolly + drift, scroll-driven). Beat 3 camera moves while pinned; gold wash stays a CSS layer. Light haze via a drifting noise layer in the same shader. | Current `<img>` + CSS `.pan` / GSAP zoom |
| Candle | 5 | Procedural 3D stand + candle (`LatheGeometry`, brass/wax `MeshStandardMaterial`), `PointLight` at the wick, billboard noise-shader flame, additive glow sprite, `Points` embers. DOM `Draggable` proxy (`#cs-candle`) stays the input; its rect maps to the 3D candle each frame. | Current DOM candle (`.cs-*` markup + `candle.js`) |

Rules for both:
- No glTF models. Beat 5 candle is procedural geometry and shaders; beats 2–3 use photos plus depth maps.
- One shared renderer helper (`src/lib/gl/shared.js`): WebGL check, DPR cap 2, `IntersectionObserver` start/pause, resize, full dispose (geometries, materials, textures, renderer).
- Loading: no UI framework installed, so the skill's "`client:visible` island" is done as `IntersectionObserver` + dynamic `import('three')`. Never in the hero. Never before first paint.
- Bail-out to the fallback when: no WebGL, `prefers-reduced-motion: reduce`, `navigator.hardwareConcurrency` ≤ 2 or `deviceMemory` ≤ 2, or load/shader failure. The fallback markup stays in the page and is hidden only after the first GL frame renders.
- Mobile: lower DPR (1.5), fewer embers (≤ 24), smaller camera move. Scene is reduced, not removed, unless the device bails out.
- Colors from tokens: gold `#D4AF37`, navy `#08111F`, cream `#F4EDE0`. Flame core warm white → gold → amber; no saturated orange outside the flame.
- Last beat (6) has no 3D and no motion. Candle scene is paused and the canvas hidden by then.
- Canvas is `aria-hidden="true"`, `pointer-events: none` (drag input stays on the DOM proxy). All story text stays real HTML.

**Fix pass (visibility).** The first Tier 3 build was technically running but looked identical to Tier 2:
- Scroll alone moved the camera ~2–9% of the frame, so the depth effect was imperceptible. The parallax now also follows the pointer (`±0.12` units, eased at `0.06`/frame, mouse only), and the plane margin grew to `1.3` so the pointer offset never reveals an edge.
- The candle rendered as a flat cream box on a flat brass "I": the `LatheGeometry` profile was ordered top-down (inward normals) and only ambient light was present. Profile is now bottom-up, with a directional key light over the ambient; the point light still does the ignition.
- Beat 5 no longer uses a photo behind the candle (it showed a second, already-lit candle). The section is a CSS light pool (`.scene-candle`); the 3D candle is the only candle, the DOM candle remains the no-WebGL fallback.

---

### 8. Adaptations (Required)

1. **Grayscale→color** is hover-only in preset. Beat 4 drives it by scroll through the GSAP scrubbed timeline (built); keep hover for `(hover: hover)` where no pin is used.
2. **Gold `#D4AF37`** as text only on navy/charcoal. On cream use for lines, borders, fills.
3. **Gold italic words** only on dark sections.
4. **Vertical labels & gridlines**: desktop only (`@media (min-width: 992px)`).
5. **Reduced motion**: keep color changes, drop scale and slide transforms.
6. **No hover lift on buttons** — gold slide only.
7. **Scrim over hero media** — `--scrim: linear-gradient(rgba(8,17,31,.7), rgba(8,17,31,.3))`.
8. **Scene height**: `100svh` (not `100vh`) in `_hero.scss` and scene rules.
9. **3D fallback**: every WebGL scene has a complete non-WebGL version already in the page (see 7a). Story reads without the canvas.
10. **3D and reduced motion**: `prefers-reduced-motion: reduce` → no WebGL init at all; candle arrives lit via DOM.
11. **Cursor**: never hidden or replaced (custom cursor SVGs removed).

---

### 9. Assets (from repo + graded stock — downloaded)

| Beat | Asset | Type | Aspect | Source | File | Size |
|------|-------|------|--------|--------|------|------|
| 1 | `banner-2700.avif` | Hero still | 21:9 | Repo | `public/banner-2700.avif` | 1.1 MB |
| 2 | Dark forest mist | Still | 3:2 | Unsplash | `public/beat2-forest-mist.jpg` | 2.3 MB |
| 3 | Rila monastery chapel | Still | 3:2 | Unsplash | `public/beat3-monastery-chapel.jpg` | 3.9 MB |
| 4a | Golden candelabra candles | Still | 2:3 | Unsplash | `public/beat4a-icons-candles.jpg` | 9.4 MB |
| 4b | Hands dipping candle wicks | Still | 2:3 | Unsplash | `public/beat4b-hands-candle.jpg` | 0.6 MB |
| 4c | Sunrise misty lake | Still | 3:2 | Unsplash | `public/beat4c-dawn-misty.jpg` | 3.3 MB |
| 5/6 | Single lit candle in dark | Still | 2:3 | Unsplash | `public/beat5-candle-lit.jpg` | 1.5 MB |

**Style lock:** All stills to be graded at build (CSS `filter: grayscale(1) sepia(0.15) contrast(1.1) brightness(0.9) hue-rotate(-10deg) saturate(0.85)`) — deep navy shadows, warm gold highlights, muted cream midtones, film grain overlay via `body::after`. No faces. Full-bleed beats (1,2,3,6) cropped to 21:9 via `object-fit: cover`; sticky panels (4a,4b,4c) at native 2:3/3:2 in `.img-editorial` frames.

**Video:** None. Ken Burns via CSS `animation-timeline` on beats 1–2.

**3D assets (Tier 3):** depth maps made by the user with Depth Anything, one per photo, 8-bit grayscale (not the 16-bit raw output). Same aspect ratio as the photo, ~1024–1500 px long edge, WebP or PNG. Naming: same base name as the photo, in `public/depth/` (e.g. `public/depth/beat2-forest-mist.webp`). Never crop or resize photo and map separately. Shader has an `invert` flag; default white = near. The candle in beat 5 is procedural (no files). three.js core ≈ 150 KB gzipped, lazy-loaded.

**Image sizes:** stills were ≈ 21 MB as JPG; user has converted and resized them to WebP, with `width`/`height` matching the HTML. Update `src` extensions in `index.astro` to the new files.

---

### 10. File Map (what changes where)

| File | State | Changes |
|------|-------|---------|
| `_variables.scss` | built | `$primary`, `$secondary`, `$border-color`, radii, `$btn-*`, fonts |
| `_base.scss` | built | h1–h3 scale, focus ring, dialog; custom cursor removed; `overflow-x: clip` |
| `_buttons.scss` | built | `.btn-dark` gold slide, `.btn-outline-light`, no hover lift |
| `_animations.scss` | built | `fade-in-up`, `drift-in`, `pan` (scale 1.05→1.15, ±2% x), reveal wrappers in `prefers-reduced-motion: no-preference` |
| `_hero.scss` | built | `.scene`, `.scene-bg`, scrim, 100svh |
| `index.scss` | built; Tier 3 adds | `:root` tokens, grain, gridlines, `.turn-*`, `.img-editorial`, candle CSS, vignette, embers. Tier 3 adds `.gl-canvas` (absolute, `inset:0`, `pointer-events:none`) |
| `src/pages/index.astro` | built; Tier 3 adds | Six beats + supporting text. Tier 3 adds `<canvas class="gl-canvas" aria-hidden="true">` in `#absence`, `#turn` and `#candle` |
| `src/layouts/Layout.astro` | built | Fonts, gridlines, back-to-top, donate dialog, imports `cinematic.js`, `candle.js`. Tier 3 adds import of `gl/` loader |
| `src/lib/cinematic.js` | built | Beat 1 letters (SplitText), beat 2 words (SplitText), beat 3 pinned years, beat 4 sticky panels |
| `src/lib/candle.js` | built; Tier 3 changes | DOM candle drag, ignite, embers, vignette. Tier 3: becomes fallback + drag proxy; dispatches `candle:lit` event for the GL scene |
| `src/lib/gl/shared.js` | **new** | Renderer factory, bail-out checks, visibility pause, resize, dispose |
| `src/lib/gl/parallax.js` | **new** | Depth-parallax scene, reused for beats 2, 3 (and 1, 4 if enabled); configured per canvas via `data-*` |
| `src/lib/gl/candle3d.js` | **new** | Beat 5 scene |
| `src/lib/gl/index.js` | **new** | Observes canvases, dynamic-imports `three` and the scene modules |
| `astro.config.mjs` | built | Playfair Display + Inter; PurgeCSS on `.astro` only |
| `package.json` | Tier 3 adds | `three` dependency |
| removed | done | `reveal.js`, `parallax.js`, `tilt3d.js`, `public/circle-*.svg` |

---

### 11. Open Decisions

Resolved:
- Fonts: Astro `Font` provider (Google) for Playfair Display + Inter.
- Candle drag: reuse `candle.js` with GSAP Draggable + InertiaPlugin.
- PurgeCSS: no JS-toggled classes; stage and pin styles are inline via `gsap.set`; ember/vignette elements exist in markup.
- `$secondary` conflict (muted gray vs glass surface): gray wins; no cards on the page.
- Candle: full 3D candle + stand with DOM proxy for drag (planned).
- Depth maps: confirm location/naming (`public/depth/<photo-name>.webp` proposed).
- Beat 1 also gets depth parallax (maps will exist).
- three.js version and keep additive sprite.
- Real `width`/`height` for images..

Open:
- add postprocessing bloom (extra weight, better flame) if needed