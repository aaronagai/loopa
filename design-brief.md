# LOOPA design brief

**Direction (approved 9 Dec 2026):** Cohere's homepage layout and style, applied to LOOPA content. Images are plain grey placeholders (`<Placeholder intent="...">`) until real assets exist.

Reference: [Cohere hero](https://mobbin.com/sites/sections/d54bc70e-c2b1-4d2b-93ce-6ecb42bb0ef4) · [industries](https://mobbin.com/sites/sections/67216acf-375e-430d-b218-a463f7a2613d) · [footer](https://mobbin.com/sites/sections/4dc7bb69-15d2-48cf-ba77-a353d23dfc44)

| # | Section | Cohere pattern |
|---|---|---|
| 1 | Header | Replaced 19 Dec 2026, see "Top bar: SpaceX" |
| 2 | Hero | Centred large light grotesk headline, pill + underlined link, 2/3 + 1/3 image row |
| 3 | Approach | Deep green band, headline + side copy, product frame |
| 4 | Industries | Full-bleed image grid after Anduril: tall, wide, two squares |
| 5 | Capabilities | Bento grid (1+2 / 2+1 / 1+1+1), grey, dark and outlined tiles |
| 6 | Story | Warm cards with mono labels (Cohere "latest news") |
| 7 | Contact | Lavender panel, angled CTA, shapes bleeding off the edge |
| 8 | Footer | Near-black, statement left, link columns, legal row |

Tokens live in `src/app/globals.css`. Type: Inter Tight (display/body), Geist Mono (labels) as stand-ins for Cohere's custom faces.

Open: logo, photography, product screenshots, contact channel.

**9 Dec 2026:** a one-to-one copy of the live cohere.com was tried and reverted at the owner's request; only its header was kept (commit 8e7e4f5 has the full version).

## Hero (9 Dec 2026)
Runway-style: full-bleed image (grey placeholder until a Sarawak landscape photo exists), 25% black scrim, centred white headline (52px phone / 96px laptop), one line, one white pill "Contact us". No logo row (no real clients yet). Reference: https://mobbin.com/sites/sections/73800d96-759e-43c4-b52c-67628bcefc83

## Design system (consolidated 9 Dec 2026)
Dark, monochrome, premium. No rounded corners anywhere.
- Colour tokens (globals.css): background #0a0a0b, surface #121214, surface-2 #1a1a1d, line #232326, line-strong #34343a, foreground #f4f4f5, body #a1a1aa, muted #71717a. No accent colour: colour only comes from photography and the wave artwork.
- Type (deck face: DIN Alternate on Apple devices, Bahnschrift on Windows, Inter Tight fallback; utilities in globals.css; labels are DIN caps, not mono): type-display 52/88, type-h2 34/52, type-h3 22/28, type-h4 18/20, type-lead 17/18, type-body 15/16, type-small 13/14, type-label (mono 12 uppercase). Every section heading is type-h2.
- Width: Container (max 1440, px-5 / md:px-8) on every section. Rhythm: sectionY = py-24 md:py-32, sections divided by a border-t hairline.
- Buttons: ButtonLink only. primary (white), secondary (outlined), dark (black, only over light imagery). Square, h-11 / sm h-9.
- Cards: border-line on surface, hover border-line-strong. Tags use type-label chips.

## Portfolio + technical drawings (18 Dec 2026)
- Sectors follow the investor deck: Agriculture & Plantations, Energy & Utilities, Maritime & Logistics, Land & Geospatial.
- Portfolio: one row per product (LadangAI, EmpanganAI, Harbourline, LasisAI), drawing (8 cols) beside deck copy + specs (4 cols), alternating sides on laptop, stacked below 1024px. Each row leads with the product name (headline beneath it in muted), links to the live product and states its data source.
- Drawings are hand-built SVG sheets (src/components/drawings): frame with grid refs, title block, DIN lettering, monochrome line weights. Harbourline and LasisAI geometry is baked from the product repos by scripts/drawings/build.py. Lines draw in once on first view; static under reduced motion.

## Section upgrade: one drawing language (18 Dec 2026)

Every illustrated section now uses the technical-drawing kit (`src/components/drawings`), so the page reads as one set of sheets:

| Section | Drawing | Notes |
|---|---|---|
| Approach | Field → Data → Intelligence → Operations, with the return loop (`FieldToDecision`, LP-05) | Replaces the empty product-shot placeholder. Links carry slow flowing dashes. |
| Capabilities | Exploded axonometric of the stack (`StackAxo`, LP-06) + layer list | Replaces the Rox tile grid. Pointing at / tapping a layer lights its plate. |
| Portfolio | Rows tightened (7/5 columns); summaries now describe each system | Industries cards keep the sector copy, so the two don't repeat. |

`Sheet` takes `size` and `grid` for non-1000×700 sheets; `Plate` is a frameless drawing (hero).

## Hero: Atlas (18 Dec 2026)

Picked from Mobbin ([Atlas](https://mobbin.com/sites/sections/178d1c34-3175-4c87-9151-fb4f7514c9e0)) over Lightship, Linear, Better Stack, Dovetail and Vizcom. Full-bleed sky photo (Mount Santubong breaking cloud, Cerevisae, CC BY-SA 4.0), fine column lines (8 on laptop, 4 on phone) with two full-width rules framing the headline, headline in caps split into two staggered lines (`type-hero`), body set in two steps, small buttons beneath. Phone: same pieces, flush left. Replaces the Batang Lupar drawing.

Motion (after Atlas): headline letters fade up one by one on first load; on scroll the hero holds for one screen while the photo drops from the cloud to the peak, the headline lifts away and the peak is left alone on screen (scrubbed, reverses on the way up). Photo regraded to a dusk palette (peach cloud, slate-teal sky) by scripts/grade-hero.py. Approach and Story headings light up word by word as they pass the middle of the screen. Reduced motion: all off.

## Top bar: SpaceX (19 Dec 2026)

Copied from live spacex.com (measured at 1470px): 74px, edge to edge, 13px bold caps tracked 0.09em, transparent over the hero, fades out on scroll down and back on scroll up (300ms). Labels with a sub-menu show a chevron and a plain list on hover. Motion recorded from their site: menu list one 500ms fade, page dim 300ms, box panel 100px glide from the right with a fade over 1s and the same back, all plain `ease`, no delay on leave, no stagger. These exceed the usual 300ms UI cap on purpose. Their "Upcoming Launches" box is our "Live systems": the four demos with thumbnails. Ours differs in three ways: square corners, "Contact us" as the last nav item, and a solid bar past the hero because our pages have text under it. Phone: full-screen black menu. Next: a video hero in the same spirit (SpaceX, Anduril, Helsing, Lockheed Martin).

## Capabilities page (19 Dec 2026)

Moved off the home page to /capabilities at the owner's request. The stack drawing (LP-06) opens the page; below it one ruled row per capability: name left, summary, what it covers and links to the live systems that show it right. No menu under Capabilities in the top bar (seven long caps lines were "an eyesore"); only Industries, with four short names, keeps one.

## Approach and Industries (19 Dec 2026)

Approach follows Helsing: one full-screen image in red (an engineer at a hydro turbine, supplied by the owner), dark on the left, text bottom left, 72px heading with its first line indented, body in a 552px column set further in. No eyebrow, button, drawing or text motion.

Industries follows Anduril: 12 columns, one tall tile (2 rows), one wide, two square. Hover, recorded from their site: the line under the name opens over 500ms `cubic-bezier(0.215, 0.61, 0.355, 1)` and lifts the name, an arrow fades in, the image does not zoom. Touch screens always show the line. Maritime uses a render of LOOPA's own 3D model; Energy uses the owner's solar panel image (20 Dec).

## Hero text (20 Dec 2026)

One block at the lower left, on the same left edge as the sections below: two-line headline, one-sentence body, buttons. No column lines, no stagger. The headline types itself out once on load (TypedLines): uneven pace, each letter runs through random characters before it locks in. `hero.video` in the content file swaps the photo for a silent looping film with a pause button.

## Agriculture tile (20 Dec 2026)

The oil palm photo carries LadangAI's plot treatment (PlotPhoto): lime outline, cells, one amber cell, pin and info card, square corners as on the rest of the site. The tag is the demo's own oil palm block (Block 12, KMN-B12). Hover brightens the plot.

## Image credits (20 Dec 2026)

No credits on or beside images (owner's request). The licences still need them, so they sit on /credits, linked from the footer's last line. Remove an entry from `src/content/credits.ts` once its photo is replaced.

## Portfolio section removed (20 Dec 2026)

Owner's request. The four demos are reached from the Industries tiles, Live systems in the top bar and the Capabilities page. "See our systems" in the hero goes to Industries.

## Our story page (20 Dec 2026)

Moved off the home page to /story at the owner's request: opening line at statement size, the other two paragraphs in columns under a rule. No new copy or images.
