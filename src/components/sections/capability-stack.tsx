"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Bolt,
  ChartLine,
  Code,
  Component,
  CpuSetting,
  Database,
  Globe,
  Hierarchy,
  Layers,
  Link,
  Map as MapIcon,
  MagicStar,
  Monitor,
  Target,
} from "reicon-react";
import { capabilities, capabilityStack, type StackIcon } from "@/content";
import { springs } from "@/lib/springs";

const icons: Record<StackIcon, typeof Code> = {
  monitor: Monitor,
  decision: Target,
  code: Code,
  platform: Layers,
  ai: MagicStar,
  workflow: Hierarchy,
  automation: Bolt,
  globe: Globe,
  map: MapIcon,
  collect: Database,
  integrate: Link,
  chart: ChartLine,
  component: Component,
  cpu: CpuSetting,
};

const nameOf = (id: string) => capabilities.find((c) => c.id === id)?.name ?? id;

/**
 * Rox-style architecture stack: layers top to bottom, each holding the
 * capabilities that live there, with a rail for the cross-cutting one.
 * On first view the layers build up from the foundation.
 */
export function CapabilityStack() {
  const reduce = useReducedMotion();
  const { layers, rail } = capabilityStack;
  const total = layers.length;

  return (
    <div className="relative rounded-xl border border-line bg-[#fafafa] p-3 md:p-4">
      {/* Fine dot grid behind the diagram. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(rgb(0_0_0/0.07)_1px,transparent_1px)] bg-size-[16px_16px] mask-[linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="relative grid gap-3 lg:grid-cols-[1fr_88px]">
        <ol className="flex flex-col gap-3">
          {layers.map((layer, i) => {
            const number = String(total - i).padStart(2, "0");
            return (
              <motion.li
                key={layer.label}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ ...springs.slow, delay: reduce ? 0 : (total - 1 - i) * 0.07 }}
                className="grid gap-3 md:grid-cols-[132px_1fr]"
              >
                <div className="flex items-baseline gap-2 px-1 pt-1 font-mono text-[11px] tracking-wider text-muted uppercase md:flex-col md:gap-1 md:pt-3">
                  <span className="text-foreground/40">{number}</span>
                  <span>{layer.label}</span>
                </div>

                <div className="flex flex-col gap-3 md:flex-row">
                  {layer.groups.map((group) => (
                    <section
                      key={group.capabilityId}
                      className="flex min-w-0 flex-1 flex-col rounded-lg border border-line bg-white p-3"
                      style={{ flexGrow: group.tiles.length }}
                    >
                      <h3 className="px-1 pb-3 text-[14px] leading-snug tracking-tight">
                        {nameOf(group.capabilityId)}
                      </h3>
                      <ul
                        className="grid flex-1 gap-2"
                        style={{ gridTemplateColumns: `repeat(${group.tiles.length}, minmax(0, 1fr))` }}
                      >
                        {group.tiles.map((tile) => {
                          const Icon = icons[tile.icon];
                          return (
                            <li
                              key={tile.label}
                              className="group/tile flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-md border border-line/80 bg-[#fcfcfc] px-2 py-3 text-center transition-colors duration-150 ease-out hover:border-foreground/25 hover:bg-white"
                            >
                              <Icon
                                size={18}
                                className="text-muted transition-colors duration-150 ease-out group-hover/tile:text-foreground"
                              />
                              <span className="text-[12px] leading-tight text-muted transition-colors duration-150 ease-out group-hover/tile:text-foreground">
                                {tile.label}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  ))}
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Cross-cutting capability: a rail beside every layer. */}
        <motion.aside
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ ...springs.slow, delay: reduce ? 0 : total * 0.07 }}
          className="flex items-center justify-between gap-3 rounded-lg border border-dashed border-foreground/20 bg-white px-4 py-3 lg:flex-col lg:justify-center lg:px-0 lg:py-6"
        >
          <span className="text-[14px] tracking-tight lg:[writing-mode:vertical-rl] lg:rotate-180">
            {nameOf(rail.capabilityId)}
          </span>
          <span className="font-mono text-[11px] tracking-wider text-muted uppercase lg:[writing-mode:vertical-rl] lg:rotate-180">
            {rail.note}
          </span>
        </motion.aside>
      </div>
    </div>
  );
}
