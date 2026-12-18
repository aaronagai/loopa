import type { Industry } from "@/types/content";

/** The four sectors from the investor deck (Dec 2026), in deck order. */
export const industries: Industry[] = [
  {
    id: "agriculture",
    name: "Agriculture & Plantations",
    short: "Field data, crop health and yield",
    summary:
      "Geospatial technology, real-time monitoring and analytics that turn field data into actionable intelligence for farms and plantations.",
    focusAreas: ["Crop health monitoring", "Field data collection", "Yield and harvest tracking", "Operational dashboards"],
  },
  {
    id: "energy",
    name: "Energy & Utilities",
    short: "Monitoring for critical infrastructure",
    summary:
      "Connecting energy assets and utility networks through real-time monitoring, predictive insights and smarter operational systems.",
    focusAreas: ["Asset monitoring", "Predictive maintenance", "Power and network dashboards", "Operational intelligence"],
  },
  {
    id: "maritime",
    name: "Maritime & Logistics",
    short: "Vessels, AIS and berth queues",
    summary:
      "Monitor vessel movements, detect AIS anomalies and manage berth queues through a unified maritime intelligence platform.",
    focusAreas: ["Vessel tracking", "AIS anomaly detection", "Berth and queue management", "Port operations"],
  },
  {
    id: "geospatial",
    name: "Land & Geospatial",
    short: "Land records, titles and spatial analytics",
    summary:
      "A unified geospatial platform for land records, title management and spatial analytics.",
    focusAreas: ["Land records", "Title management", "Terrain and mapping", "Spatial analytics"],
  },
];
