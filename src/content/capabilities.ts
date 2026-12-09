import type { Capability } from "@/types/content";

export const capabilities: Capability[] = [
  { id: "software", name: "Custom software and platform development" },
  { id: "data", name: "Data collection, integration and visualization" },
  { id: "ai", name: "AI integrations, workflows and automation" },
  {
    id: "dashboards",
    name: "Operational dashboards and decision-support interfaces",
  },
  { id: "transformation", name: "Digital transformation" },
  { id: "geospatial", name: "Geospatial technology and spatial analytics" },
  {
    id: "products",
    name: "Reusable software components and proprietary technology",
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
