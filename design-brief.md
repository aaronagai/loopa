# LOOPA design brief

**Direction (approved 9 Dec 2026):** Cohere's homepage layout and style, applied to LOOPA content. Images are plain grey placeholders (`<Placeholder intent="...">`) until real assets exist.

Reference: [Cohere hero](https://mobbin.com/sites/sections/d54bc70e-c2b1-4d2b-93ce-6ecb42bb0ef4) · [industries](https://mobbin.com/sites/sections/67216acf-375e-430d-b218-a463f7a2613d) · [footer](https://mobbin.com/sites/sections/4dc7bb69-15d2-48cf-ba77-a353d23dfc44)

| # | Section | Cohere pattern |
|---|---|---|
| 1 | Header | Matched to live cohere.com (kept from the 1:1 pass): fixed 60px bar, LOOPA logo, nav labels roll up on hover, Industries/Capabilities open a 650ms drawer with a grey Featured column, page behind blurs and dims, glow CTA; menu panel on phone |
| 2 | Hero | Centred large light grotesk headline, pill + underlined link, 2/3 + 1/3 image row |
| 3 | Approach | Deep green band, headline + side copy, product frame |
| 4 | Industries | Photo card rail, arrows top-right, progress bar |
| 5 | Capabilities | Bento grid (1+2 / 2+1 / 1+1+1), grey, dark and outlined tiles |
| 6 | Story | Warm cards with mono labels (Cohere "latest news") |
| 7 | Contact | Lavender panel, angled CTA, shapes bleeding off the edge |
| 8 | Footer | Near-black, statement left, link columns, legal row |

Tokens live in `src/app/globals.css`. Type: Inter Tight (display/body), Geist Mono (labels) as stand-ins for Cohere's custom faces.

Open: logo, photography, product screenshots, contact channel.

**9 Dec 2026:** a one-to-one copy of the live cohere.com was tried and reverted at the owner's request; only its header was kept (commit 8e7e4f5 has the full version).

## Hero (9 Dec 2026)
Runway-style: full-bleed image (grey placeholder until a Sarawak landscape photo exists), 25% black scrim, centred white headline (52px phone / 96px laptop), one line, one white pill "Contact us". No logo row (no real clients yet). Reference: https://mobbin.com/sites/sections/73800d96-759e-43c4-b52c-67628bcefc83
