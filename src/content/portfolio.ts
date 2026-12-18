/**
 * Portfolio: one product per sector, as in the investor deck (Dec 2026).
 * Headlines and summaries are the deck's; figures come from each product.
 * The products are LOOPA's own builds, not client work: each `note` says
 * where its data comes from, as the product itself does.
 */

/** Where the live products are hosted. Switch to https://loopa.my once they move. */
const productHost = "https://aaronagai.com";

export type Product = {
  id: "ladang" | "apung" | "harbourline" | "lasisai";
  name: string;
  sector: string;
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
    sector: "Agriculture & Plantations",
    headline: "Turning field data into actionable intelligence.",
    summary:
      "Combining geospatial technology, real-time monitoring and analytics to optimise agricultural operations.",
    specs: [
      ["Site", "Padi, Lundu"],
      ["Area", "248 ha · 14 fields"],
      ["Field network", "170 sensors · 12 tractors"],
      ["Outputs", "Crop health, stress zones, yield"],
    ],
    note: "Demo data on real drone and satellite imagery.",
    href: `${productHost}/ladang/`,
  },
  {
    id: "apung",
    name: "Apung",
    sector: "Energy & Utilities",
    headline: "Intelligent monitoring for critical infrastructure.",
    summary:
      "Connecting energy assets and utility networks through real-time monitoring, predictive insights and smarter operational systems.",
    specs: [
      ["Site", "Batang Ai reservoir, Lubok Antu"],
      ["Asset", "50 MWac floating solar"],
      ["Firming", "Batang Ai hydro, 108 MW"],
      ["Monitors", "Output, module temperature, moorings"],
    ],
    note: "Concept. Telemetry is simulated; not affiliated with Sarawak Energy.",
    href: `${productHost}/apung/`,
  },
  {
    id: "harbourline",
    name: "Harbourline",
    sector: "Maritime & Logistics",
    headline: "Real-time intelligence for smarter port operations.",
    summary:
      "Monitor vessel movements, detect AIS anomalies and manage berth queues through a unified maritime intelligence platform.",
    specs: [
      ["Port", "Bintulu, Tanjung Kidurong"],
      ["Lanes", "LNG, container, Samalaju, Kemena"],
      ["Terrain", "SRTM, 38 m grid"],
      ["Alerts", "AIS gaps, anchor drag, queue delays"],
    ],
    note: "Real port geometry; vessels and AIS are demo data.",
    href: `${productHost}/harbourline/`,
  },
  {
    id: "lasisai",
    name: "LasisAI",
    sector: "Land & Geospatial",
    headline: "Bringing land information into one intelligent platform.",
    summary: "A unified geospatial platform for land records, title management and spatial analytics.",
    specs: [
      ["Coverage", "Any lot in Sarawak"],
      ["Boundaries", "eLASIS public map service"],
      ["Terrain", "SRTM relief, 2D and 3D"],
      ["Records", "Title, area, tenure, neighbours"],
    ],
    note: "Boundaries from the state's public cadastre.",
    href: `${productHost}/geran/`,
  },
];
