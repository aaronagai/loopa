/**
 * Portfolio: one product per sector, as in the investor deck (Dec 2026).
 * Headlines are the deck's; summaries describe what each system does, and
 * figures come from the product itself (the Industries cards carry the
 * sector-level copy, so the two sections don't repeat each other).
 * The products are LOOPA's own builds, not client work: each `note` says
 * where its data comes from, as the product itself does. Product names are
 * working titles, so they stay off the page: `name` is internal only.
 */

/**
 * Live demos are served from this site at /demo/<sector>/: the deploy workflow
 * copies each product repo in (see .github/workflows/deploy.yml).
 */
const demo = (sector: string) => `/demo/${sector}/`;

export type Product = {
  id: "ladang" | "apung" | "harbourline" | "lasisai";
  /** Working title, not shown on the site. */
  name: string;
  sector: string;
  /** Short sector name for the drawing title block. */
  short: string;
  headline: string;
  summary: string;
  specs: [label: string, value: string][];
  note: string;
  href: string;
};

export const portfolioIntro = {
  heading: "Systems we have built.",
  sub: "One for each industry we serve.",
};

export const portfolio: Product[] = [
  {
    id: "ladang",
    name: "Ladang",
    short: "Agriculture",
    sector: "Agriculture & Plantations",
    headline: "Turning field data into actionable intelligence.",
    summary:
      "A field operations dashboard for a 248 ha padi scheme in Lundu: crop health, stress zones and yield, from drone imagery and a network of field sensors.",
    specs: [
      ["Site", "Padi, Lundu"],
      ["Area", "248 ha · 14 fields"],
      ["Field network", "170 sensors · 12 tractors"],
      ["Outputs", "Crop health, stress zones, yield"],
    ],
    note: "Demo data on real drone and satellite imagery.",
    href: demo("agriculture"),
  },
  {
    id: "apung",
    name: "Apung",
    short: "Energy",
    sector: "Energy & Utilities",
    headline: "Intelligent monitoring for critical infrastructure.",
    summary:
      "A monitoring console for a 50 MWac floating solar array on the Batang Ai reservoir: output, module temperature and moorings, with the panels that need attention marked.",
    specs: [
      ["Site", "Batang Ai reservoir, Lubok Antu"],
      ["Asset", "50 MWac floating solar"],
      ["Firming", "Batang Ai hydro, 108 MW"],
      ["Monitors", "Output, module temperature, moorings"],
    ],
    note: "Concept. Telemetry is simulated; not affiliated with Sarawak Energy.",
    href: demo("energy"),
  },
  {
    id: "harbourline",
    name: "Harbourline",
    short: "Maritime",
    sector: "Maritime & Logistics",
    headline: "Real-time intelligence for smarter port operations.",
    summary:
      "A traffic watch for Bintulu Port: vessels on the approach lanes, AIS gaps and anchor drag flagged, and the berth queue, over the port's real terrain.",
    specs: [
      ["Port", "Bintulu, Tanjung Kidurong"],
      ["Lanes", "LNG, container, Samalaju, Kemena"],
      ["Terrain", "SRTM, 38 m grid"],
      ["Alerts", "AIS gaps, anchor drag, queue delays"],
    ],
    note: "Real port geometry; vessels and AIS are demo data.",
    href: demo("maritime"),
  },
  {
    id: "lasisai",
    name: "LasisAI",
    short: "Land",
    sector: "Land & Geospatial",
    headline: "Bringing land information into one intelligent platform.",
    summary:
      "A land records workspace for Sarawak: find any lot and see its boundary, title, tenure and neighbours on 2D or 3D terrain.",
    specs: [
      ["Coverage", "Any lot in Sarawak"],
      ["Boundaries", "eLASIS public map service"],
      ["Terrain", "SRTM relief, 2D and 3D"],
      ["Records", "Title, area, tenure, neighbours"],
    ],
    note: "Boundaries from the state's public cadastre.",
    href: demo("land"),
  },
];
