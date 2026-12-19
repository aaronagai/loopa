import type { Industry } from "@/types/content";
import { portfolio } from "./portfolio";

const live = (id: string) => portfolio.find((p) => p.id === id)!.href;

/**
 * The four sectors from the investor deck (Dec 2026), in deck order. Maritime
 * shows the 3D model from LOOPA's own demo; the energy image is the owner's.
 */
export const industries: Industry[] = [
  {
    id: "agriculture",
    image: { src: "/industries/agriculture.jpg", alt: "Aerial view of an oil palm estate, its access roads winding between the rows" },
    // The oil palm block from the LadangAI demo, as its own tag shows it.
    plot: { name: "Block 12", code: "KMN-B12", ndvi: "0.68", change: "+0.01", stage: "Fruit fill, wk 11" },
    href: live("ladangai"),
    name: "Agriculture & Plantations",
    short: "Field data, crop health and yield",
    summary:
      "Geospatial technology, real-time monitoring and analytics that turn field data into actionable intelligence for farms and plantations.",
    focusAreas: ["Crop health monitoring", "Field data collection", "Yield and harvest tracking", "Operational dashboards"],
  },
  {
    id: "energy",
    image: { src: "/industries/energy.jpg", alt: "Two solar panels side by side in a dark room, lit by strips of white light" },
    href: live("empanganai"),
    name: "Energy & Utilities",
    short: "Monitoring for critical infrastructure",
    summary:
      "Connecting energy assets and utility networks through real-time monitoring, predictive insights and smarter operational systems.",
    focusAreas: ["Asset monitoring", "Predictive maintenance", "Power and network dashboards", "Operational intelligence"],
  },
  {
    id: "maritime",
    image: { src: "/industries/maritime.jpg", alt: "3D model of a port, with one ship entering the basin and another following" },
    href: live("harbourline"),
    name: "Maritime & Logistics",
    short: "Vessels, AIS and berth queues",
    summary:
      "Monitor vessel movements, detect AIS anomalies and manage berth queues through a unified maritime intelligence platform.",
    focusAreas: ["Vessel tracking", "AIS anomaly detection", "Berth and queue management", "Port operations"],
  },
  {
    id: "geospatial",
    image: { src: "/industries/land.jpg", alt: "Satellite view of forest, rivers and cleared land" },
    href: live("lasisai"),
    name: "Land & Geospatial",
    short: "Land records, titles and spatial analytics",
    summary:
      "A unified geospatial platform for land records, title management and spatial analytics.",
    focusAreas: ["Land records", "Title management", "Terrain and mapping", "Spatial analytics"],
  },
];

/** Photo credits for the tiles (the licence asks for them). */
export const industryCredits = [
  { label: "Oil palm: T. R. Shankar Raman, CC BY-SA 4.0, cropped, graded and annotated", href: "https://commons.wikimedia.org/wiki/File:Oil_palm_and_rainforest_fragment_Borneo.JPG" },
  { label: "Satellite: NASA/METI/AIST/Japan Space Systems", href: "https://commons.wikimedia.org/wiki/File:Brunei-Sarawak_Border_(ASTER).jpg" },
];
