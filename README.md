# LOOPA

Company website for **LOOPA** (Loopa Systems), a technology company from Sarawak, Malaysia.

> Move Beyond the Current.

**Status:** project setup. Pages render an unstyled content wireframe; the visual design (palette, typography, layout) has not been chosen yet.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19
- TypeScript
- Tailwind CSS 4
- [Motion](https://motion.dev) for animation, [Reicon](https://reicon.dev) for icons (installed, not yet used)

## Requirements

- Node.js 20.9 or later
- npm

## Getting started

```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check, no output |

## Project structure

```
src/
  app/                 Routes, root layout, metadata, robots.txt, sitemap.xml
    globals.css        Tailwind entry + design tokens (neutral placeholders)
  components/
    layout/            Site header and footer
    sections/          Home page sections (hero, about, industries, ...)
    ui/                Reusable primitives (Container, Section, SectionHeader)
  content/             All website copy and company facts
  lib/                 Helpers: cn() class merging, motion tokens
  types/               Shared content types
public/                Static files (logo, images, OG image)
```

### Editing content

All copy lives in `src/content/`. Components only render what they are given, so text changes never touch component code.

- `site.ts`: name, tagline, description, contact details, site URL
- `navigation.ts`: header links (anchors match section ids)
- `home.ts`: copy for each home page section
- `industries.ts`, `capabilities.ts`: list content

Only add confirmed facts. No placeholder clients, case studies, testimonials or metrics.

### Adding a section

1. Add its copy to `src/content/home.ts`.
2. Create `src/components/sections/<name>.tsx` using `Section` and `SectionHeader`.
3. Export it from `src/components/sections/index.ts` and place it in `src/app/page.tsx`.
4. Add a nav entry in `src/content/navigation.ts` if it needs one.

## Open items

- Visual direction (from Mobbin references)
- Logo, favicon and Open Graph image (`src/app/favicon.ico` is the Next.js default)
- Confirmed contact details (`site.contact` in `src/content/site.ts`)
- Domain: set `NEXT_PUBLIC_SITE_URL` when hosting is decided
