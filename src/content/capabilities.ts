import type { Capability } from "@/types/content";

/**
 * The capabilities page, one row each. `includes` uses the names from the
 * stack below; `seenIn` lists portfolio ids whose live demo shows the work.
 */
export const capabilities: Capability[] = [
  {
    id: "software",
    name: "Custom software and platform development",
    summary: "Web platforms, mobile apps and internal tools, shaped around how your teams already work.",
    includes: ["Web platforms", "Mobile apps", "Internal tools", "Client portals"],
  },
  {
    id: "data",
    name: "Data collection, integration and visualization",
    summary: "Sensor readings, field surveys, drone imagery and spreadsheets, brought into one place and made easy to read.",
    includes: ["Sensors and IoT", "Field surveys", "Drone imagery", "Enterprise systems"],
    seenIn: ["ladangai"],
  },
  {
    id: "ai",
    name: "AI integrations, workflows and automation",
    summary: "AI where it removes work: flagging problems early, summarizing long records and moving routine tasks along.",
    includes: ["AI integrations", "Workflows", "Automation"],
  },
  {
    id: "dashboards",
    name: "Operational dashboards and decision-support interfaces",
    summary: "Screens that show what is happening, what needs attention and where to act first.",
    includes: ["Operational dashboards", "Decision support", "Alerts"],
    seenIn: ["empanganai", "harbourline"],
  },
  {
    id: "transformation",
    name: "Digital transformation",
    summary: "Moving paper and disconnected systems onto software, one process at a time, with the people who will use it.",
    includes: ["Process digitization", "System modernization", "Team adoption"],
  },
  {
    id: "geospatial",
    name: "Geospatial technology and spatial analytics",
    summary: "Land, assets and terrain on one map, in 2D and 3D, with the records attached to each place.",
    includes: ["GIS and maps", "Spatial analytics", "Terrain models"],
    seenIn: ["lasisai"],
  },
  {
    id: "products",
    name: "Reusable software components and proprietary technology",
    summary: "Shared building blocks we carry from one system to the next, so each new one starts from working parts.",
    includes: ["Reusable components", "Shared modules", "Access control", "Audit trails"],
  },
];

/**
 * The capabilities drawn as one system, copied from Rox's architecture
 * diagram: each layer sits inside the one above it, and the last row
 * splits in two. `icon` keys map to Reicon icons in
 * components/sections/capability-stack.tsx.
 */
export type StackIcon =
  | "web" | "mobile" | "dashboard" | "decision" | "code" | "tools" | "portal"
  | "ai" | "workflow" | "automation" | "globe" | "map"
  | "process" | "modernize" | "adoption"
  | "component" | "modules" | "access" | "audit" | "governance"
  | "sensor" | "survey" | "drone" | "sheet" | "enterprise" | "gis";

export type StackTile = { label: string; icon: StackIcon };
export type StackBox = { title: string; tiles: StackTile[]; linked?: boolean };

export const capabilityStack: { layers: StackBox[]; base: StackBox[] } = {
  layers: [
    {
      title: "Interfaces / Software",
      tiles: [
        { label: "Web Platforms", icon: "web" },
        { label: "Mobile Apps", icon: "mobile" },
        { label: "Operational Dashboards", icon: "dashboard" },
        { label: "Decision Support", icon: "decision" },
        { label: "Custom Software", icon: "code" },
        { label: "Internal Tools", icon: "tools" },
        { label: "Client Portals", icon: "portal" },
      ],
    },
    {
      title: "Intelligence & Automation",
      linked: true,
      tiles: [
        { label: "AI Integrations", icon: "ai" },
        { label: "Workflows", icon: "workflow" },
        { label: "Automation", icon: "automation" },
        { label: "Geospatial Technology", icon: "globe" },
        { label: "Spatial Analytics", icon: "map" },
      ],
    },
    {
      title: "Digital Transformation Layer",
      tiles: [
        { label: "Process Digitization", icon: "process" },
        { label: "System Modernization", icon: "modernize" },
        { label: "Team Adoption", icon: "adoption" },
      ],
    },
  ],
  base: [
    {
      title: "Proprietary Technology",
      tiles: [
        { label: "Reusable Components", icon: "component" },
        { label: "Shared Modules", icon: "modules" },
        { label: "Access Control", icon: "access" },
        { label: "Audit Trails", icon: "audit" },
        { label: "Governance", icon: "governance" },
      ],
    },
    {
      title: "Data Sources",
      tiles: [
        { label: "Sensors / IoT", icon: "sensor" },
        { label: "Field Surveys", icon: "survey" },
        { label: "Drone Imagery", icon: "drone" },
        { label: "Spreadsheets", icon: "sheet" },
        { label: "Enterprise Systems", icon: "enterprise" },
        { label: "GIS / Maps", icon: "gis" },
      ],
    },
  ],
};
