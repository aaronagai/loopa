import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Bolt,
  Buildings,
  ChartLine,
  Checklist,
  Clipboard,
  Code,
  Component,
  Doc,
  Globe,
  GlobePointer,
  Grid,
  Hierarchy,
  Key,
  Layers,
  Lock,
  MagicStar,
  Map as MapIcon,
  Mobile,
  Monitor,
  Plane,
  Refresh,
  Target,
  Users,
  Wifi,
  Window,
} from "reicon-react";
import { capabilityStack, type StackBox, type StackIcon } from "@/content";
import { cn } from "@/lib/utils";

const icons: Record<StackIcon, typeof Code> = {
  web: GlobePointer,
  mobile: Mobile,
  dashboard: Monitor,
  decision: Target,
  code: Code,
  tools: Window,
  portal: Users,
  ai: MagicStar,
  workflow: Hierarchy,
  automation: Bolt,
  globe: Globe,
  map: MapIcon,
  process: Checklist,
  modernize: Refresh,
  adoption: ChartLine,
  component: Component,
  modules: Layers,
  access: Lock,
  audit: Doc,
  governance: Buildings,
  sensor: Wifi,
  survey: Clipboard,
  drone: Plane,
  sheet: Grid,
  enterprise: Key,
  gis: MapIcon,
};

/** One tile: dashed outline, centred line icon, two-line grey label. */
function Tile({ label, icon, linked }: { label: string; icon: StackIcon; linked?: boolean }) {
  const Icon = icons[icon];
  return (
    <li className="group/tile relative flex min-h-[96px] flex-col items-center justify-center gap-2.5 border border-dashed border-[#dcdad6] bg-[#f6f5f3] px-2 py-4 text-center transition-colors duration-150 ease-out hover:border-[#bdbab4] hover:bg-[#f1f0ed]">
      {linked && (
        <ArrowUpRight
          size={11}
          aria-hidden
          className="absolute top-2 right-2 text-[#8a8780] transition-colors duration-150 ease-out group-hover/tile:text-foreground"
        />
      )}
      <Icon
        size={22}
        aria-hidden
        className="text-[#6f6c66] transition-colors duration-150 ease-out group-hover/tile:text-foreground"
      />
      <span className="max-w-[10rem] text-[13px] leading-[1.35] text-[#7a7770] transition-colors duration-150 ease-out group-hover/tile:text-foreground">
        {label}
      </span>
    </li>
  );
}

function Tiles({ box, cols }: { box: StackBox; cols: string }) {
  return (
    <ul className={cn("grid gap-2.5 md:gap-4", cols)}>
      {box.tiles.map((t) => (
        <Tile key={t.label} {...t} linked={box.linked} />
      ))}
    </ul>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <h3 className="px-2.5 pt-4 pb-4 text-[19px] leading-tight tracking-[-0.02em] md:px-2.5 md:pt-5 md:pb-5 md:text-[22px]">
      {children}
    </h3>
  );
}

/** Nested layer: sits inside its parent with a small inset on three sides. */
function Layer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mt-2.5 border border-dashed border-[#e3e1dd] bg-[#fbfbfa] px-1.5 pb-1.5 md:mt-4 md:px-2.5 md:pb-2.5", className)}>
      {children}
    </div>
  );
}

/**
 * Copy of Rox's architecture diagram: a white card whose layers nest one
 * inside the other, ending in a split row.
 */
export function CapabilityStack() {
  const [interfaces, intelligence, transformation] = capabilityStack.layers;
  const [proprietary, sources] = capabilityStack.base;

  return (
    <div className="border border-[#e6e4e0] bg-white px-1.5 pb-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.03)] md:px-2.5 md:pb-2.5">
      <Title>{interfaces.title}</Title>
      <Tiles box={interfaces} cols="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 max-sm:[&>li:last-child:nth-child(odd)]:col-span-2" />

      <Layer>
        <Title>{intelligence.title}</Title>
        <Tiles box={intelligence} cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 max-sm:[&>li:last-child:nth-child(odd)]:col-span-2" />

        <Layer>
          <Title>{transformation.title}</Title>
          <Tiles box={transformation} cols="grid-cols-3" />

          <div className="grid gap-2.5 md:gap-4 lg:grid-cols-[5fr_6fr]">
            {[proprietary, sources].map((box) => (
              <Layer key={box.title}>
                <Title>{box.title}</Title>
                <Tiles
                  box={box}
                  cols={box.tiles.length > 5 ? "grid-cols-3 sm:grid-cols-6" : "grid-cols-3 sm:grid-cols-5"}
                />
              </Layer>
            ))}
          </div>
        </Layer>
      </Layer>
    </div>
  );
}
