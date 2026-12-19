import type { Industry } from "@/types/content";
import { portfolio } from "./portfolio";

const live = (id: string) => portfolio.find((p) => p.id === id)!.href;

/**
 * The four sectors from the investor deck (Dec 2026), in deck order. Each card
 * previews the product LOOPA built for it (public/work: crops of the live sites).
 */
export const industries: Industry[] = [
  {
    id: "agriculture",
    preview: { src: "/work/ladangai.jpg", alt: "LadangAI field management dashboard: drone imagery of padi fields at Kayan Bend, Lundu, with eight plots outlined", href: live("ladangai") },
    name: "Agriculture & Plantations",
    short: "Field data, crop health and yield",
    summary:
      "Geospatial technology, real-time monitoring and analytics that turn field data into actionable intelligence for farms and plantations.",
    focusAreas: ["Crop health monitoring", "Field data collection", "Yield and harvest tracking", "Operational dashboards"],
  },
  {
    id: "energy",
    preview: { src: "/work/empanganai.jpg", alt: "EmpanganAI floating solar monitoring dashboard: 3D model of a floating solar block on Batang Ai reservoir with three panels flagged", href: live("empanganai") },
    name: "Energy & Utilities",
    short: "Monitoring for critical infrastructure",
    summary:
      "Connecting energy assets and utility networks through real-time monitoring, predictive insights and smarter operational systems.",
    focusAreas: ["Asset monitoring", "Predictive maintenance", "Power and network dashboards", "Operational intelligence"],
  },
  {
    id: "maritime",
    preview: { src: "/work/harbourline.jpg", alt: "Harbourline port operations dashboard: 3D model of Bintulu port with a container feeder entering the basin", href: live("harbourline") },
    name: "Maritime & Logistics",
    short: "Vessels, AIS and berth queues",
    summary:
      "Monitor vessel movements, detect AIS anomalies and manage berth queues through a unified maritime intelligence platform.",
    focusAreas: ["Vessel tracking", "AIS anomaly detection", "Berth and queue management", "Port operations"],
  },
  {
    id: "geospatial",
    preview: { src: "/work/lasisai.jpg", alt: "LasisAI land title dashboard: contoured 3D terrain near Serian with a land lot highlighted in orange", href: live("lasisai") },
    name: "Land & Geospatial",
    short: "Land records, titles and spatial analytics",
    summary:
      "A unified geospatial platform for land records, title management and spatial analytics.",
    focusAreas: ["Land records", "Title management", "Terrain and mapping", "Spatial analytics"],
  },
];
