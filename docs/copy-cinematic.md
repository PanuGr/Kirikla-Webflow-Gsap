# Copy — Cinematic Page: Kirikla Klooster

## Storyboard (copy lines filled)

Tier 3. Motion column shows the built (Tier 2) behavior; **[T3]** marks the WebGL layer to add.

| # | Beat | Intent | Media | Motion | Copy line | Exit |
|---|---|---|---|---|---|---|
| 1 | Arrival | Hook + promise | Hero banner still, full-bleed | Banner fades in, scale 1.04→1.00 over 2.4 s. Headline letters rise in stagger (SplitText), intro line and scroll hint fade in after. | **Kirikla Klooster** — The only Orthodox men's monastery in Estonia. | Scroll hint |
| 2 | Absence | Name the loss | Dark landscape still, deep grade | Headline words rise on entry (SplitText). Slow dolly + pan on the still (CSS view timeline, scale 1.05→1.15, ±2% x). **[T3]** depth-parallax: camera moves through the still using its depth map, light haze drifts. | For a century, Estonia's monks had *no home* of their own. | Hard cut to black |
| 3 | Turn | The founding | Chapel still, gold light | **Pinned scene.** Four years step through one at a time with a short notice; gold line fills across the whole scrub; chapel still zooms 1.0→1.1; gold light wash arrives with 2026. **[T3]** camera pushes through the chapel's depth map during the pin. | 1991 → 2026 timeline (below) | Scroll out |
| 4 | Brotherhood | Proof | Three stills: icons, hands at work, dawn | **Sticky scene.** Three panels cross-fade as you scroll; each image goes grayscale→color as its panel arrives. | Prayer. Work. Rest. Two brothers, and room for more. | Scroll out |
| 5 | Candle | Signature moment | Candle stage over dark still | Drag candle onto stand (or press "Light the candle") → snaps → flame ignites, glow blooms, embers rise, section vignette darkens so the flame is the only light. **[T3]** 3D candle and stand, real point light on the stand, shader flame, particle embers. | Light a candle for the brotherhood. | Scroll out |
| 6 | Ask | Release, one CTA | Plain navy | **None.** Hover feedback on the button only (gold slide). No 3D. | Support the brotherhood. Every gift builds the monastery. | End |

### Beat 3 timeline copy

| Year | Notice |
|---|---|
| 1991 | Estonia regains independence. The monastery remains on the Russian side of the border. |
| 2024 | The new Bishop of Haapsalu, a monk of Mount Athos, expresses his wish to establish a men's monastery. |
| 2025 | Kirikla Monastery is founded. |
| 2026 | A home is given to the brotherhood, forty kilometres from Tallinn. |

## Signature Moment

**The candle.** The visitor lights a candle themselves and it stays lit: the one physical act on the page, standing in for the donation that keeps two monks and a half-built monastery alive. Proof line: *two brothers, one lit candle, 40 km from Tallinn.* Tier 3 makes the light real: the flame lights the stand and the room goes dark around it. The depth-parallax scenes are atmosphere, not a second signature moment.

## Reduced-Motion Variant

No pinning, no scrub, no pan, **no WebGL**. Beat 1 shows banner and headline at rest. Beat 2 shows the still and full headline. Beat 3 becomes a stacked list of the four years with notices and the full gold line. Beat 4 becomes three stacked editorial stills with full text. Beat 5: the candle arrives already lit on the stand (DOM), vignette in place, message *Your light burns for the brotherhood*. Beat 6 unchanged. Still reads as a complete story.

## Mobile / Touch

Drag works via pointer events; a visible **"Light the candle"** button is the tap and keyboard path. Pinned and sticky scenes (beats 3 and 4) collapse to stacked full-width stills under 768 px. Beats 1, 2 and 5 animations still run on mobile. 3D scenes run at lower quality on mobile (DPR 1.5, fewer embers, smaller camera move) and bail out to the DOM version on low-power devices or when WebGL is missing. No hover-only reveals.

## Supporting text

Plain section below the story (`#about` in `index.astro`), no animation. Real HTML for indexing.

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
