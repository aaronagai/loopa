# LOOPA design brief

**Direction (approved 9 Dec 2026):** a one-to-one copy of cohere.com's live homepage (layout, type scale, colours, spacing and interactions), carrying LOOPA content. Images are plain grey `<Placeholder intent="...">` blocks until real assets exist. Values were read from cohere.com's computed styles and CSS.

## Header (matched behaviour)
- Fixed white bar, 60px. Logo, then nav items (14px, `px-3 py-1.5` pills), CTA pill on the right.
- Hover: the label rolls up (two stacked copies, 300ms ease-out).
- Items with a drawer: grey `#f2f2f2` pill while open (200ms); drawer opens via grid-rows 0fr→1fr over 650ms ease-in-out; drawer items fade down (`fadeInDownDrawer`, 0.5s); grey 312px "Featured" column on the right.
- The page behind blurs (30px) and dims (black/20) over 300ms, masked to fade out downward.
- Primary buttons: a blurred coral→lilac glow slides in behind on hover (0.5s).

## Sections (Cohere → LOOPA)
| Cohere | LOOPA |
|---|---|
| Hero "Your AI. Your rules." 96px + full-width product image | "Move Beyond the Current." + grey hero image |
| Client-logo marquee (69s) | Text marquee of the sectors served (no clients yet) |
| Full-bleed split "AI for Empowerment" | "Born in Sarawak. Built for the real world." |
| Sand "Purpose-built AI solutions", sticky stacked cards | "What we build": 3 capability cards |
| "Powering progress across industries" accordion | Energy / Utilities / Geospatial accordion |
| "Why leading teams trust Cohere" cards | "The story behind the name" cards |
| Latest news | Omitted (no news yet) |
| Pine security band + certification badges | Approach band + capability marks (grey circles) |
| "Ready to put AI to work?" image CTA | "Ready to move beyond the current?" |
| Dark footer | Dark footer, LOOPA columns |

## Type
Cohere's fonts are licensed custom faces; we use the fallbacks Cohere itself declares: Space Grotesk (for CohereText headlines), Inter (for Unica77 body), Geist Mono (for CohereMono eyebrows).

## Open
Real photography and product shots, capability icons, contact channel, client logos (when they exist).
