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
    short: "See every field. Act sooner.",
    summary:
      "Bring field data, crop health and yield into one operating picture for farms and plantations.",
    focusAreas: ["Crop health monitoring", "Field data collection", "Yield and harvest tracking", "Operational dashboards"],
  },
  {
    id: "energy",
    image: { src: "/industries/energy.jpg", alt: "Two solar panels side by side in a dark room, lit by strips of white light" },
    href: live("empanganai"),
    name: "Energy & Utilities",
    short: "Know which assets need attention.",
    summary:
      "Connect energy assets and utility networks so teams can see what is changing and respond with better information.",
    focusAreas: ["Asset monitoring", "Predictive maintenance", "Power and network dashboards", "Operational intelligence"],
  },
  {
    id: "maritime",
    image: { src: "/industries/maritime.jpg", alt: "3D model of a port, with one ship entering the basin and another following" },
    href: live("harbourline"),
    name: "Maritime & Logistics",
    short: "See the port. Anticipate the next move.",
    summary:
      "Bring vessel movements, AIS anomalies and berth queues into one clearer view of port operations.",
    focusAreas: ["Vessel tracking", "AIS anomaly detection", "Berth and queue management", "Port operations"],
  },
  {
    id: "geospatial",
    image: { src: "/industries/land.jpg", alt: "Satellite view of forest, rivers and cleared land" },
    href: live("lasisai"),
    name: "Land & Geospatial",
    short: "Every lot. One operating picture.",
    summary:
      "Connect land records, titles, terrain and spatial analytics in one geospatial workspace.",
    focusAreas: ["Land records", "Title management", "Terrain and mapping", "Spatial analytics"],
  },
];
