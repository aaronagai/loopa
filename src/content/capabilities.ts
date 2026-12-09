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
 * The capabilities drawn as one system (Rox-style stack), top layer first.
 * Tile labels are split from the capability names above; `icon` keys map
 * to Reicon icons in components/sections/capability-stack.tsx.
 */
export type StackIcon =
  | "monitor" | "decision" | "code" | "platform"
  | "ai" | "workflow" | "automation" | "globe" | "map"
  | "collect" | "integrate" | "chart"
  | "component" | "cpu";

export type StackGroup = {
  capabilityId: Capability["id"];
  tiles: { label: string; icon: StackIcon }[];
};

export const capabilityStack: {
  layers: { label: string; groups: StackGroup[] }[];
  rail: { capabilityId: Capability["id"]; note: string };
} = {
  layers: [
    {
      label: "Interfaces",
      groups: [
        {
          capabilityId: "dashboards",
          tiles: [
            { label: "Operational dashboards", icon: "monitor" },
            { label: "Decision support", icon: "decision" },
          ],
        },
        {
          capabilityId: "software",
          tiles: [
            { label: "Custom software", icon: "code" },
            { label: "Platform development", icon: "platform" },
          ],
        },
      ],
    },
    {
      label: "Intelligence",
      groups: [
        {
          capabilityId: "ai",
          tiles: [
            { label: "AI integrations", icon: "ai" },
            { label: "Workflows", icon: "workflow" },
            { label: "Automation", icon: "automation" },
          ],
        },
        {
          capabilityId: "geospatial",
          tiles: [
            { label: "Geospatial technology", icon: "globe" },
            { label: "Spatial analytics", icon: "map" },
          ],
        },
      ],
    },
    {
      label: "Data",
      groups: [
        {
          capabilityId: "data",
          tiles: [
            { label: "Data collection", icon: "collect" },
            { label: "Integration", icon: "integrate" },
            { label: "Visualization", icon: "chart" },
          ],
        },
      ],
    },
    {
      label: "Foundation",
      groups: [
        {
          capabilityId: "products",
          tiles: [
            { label: "Reusable components", icon: "component" },
            { label: "Proprietary technology", icon: "cpu" },
          ],
        },
      ],
    },
  ],
  rail: {
    capabilityId: "transformation",
    note: "Across every layer",
  },
};
