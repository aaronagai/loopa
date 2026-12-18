"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { home, primaryCta, site } from "@/content";
import { ButtonLink } from "@/components/ui";

/**
 * Atlas-style hero. One full-bleed sky (Mount Santubong breaking the
 * cloud), fine column lines over it, the headline split into two staggered
 * caps lines, the body set in two steps.
 *
 * Motion, after Atlas:
 * - first load: headline letters fade up in sequence (a one-time moment);
 * - scroll: the screen holds while the camera drops out of the cloud to the
 *   peak; the headline lifts away and the sign-off settles over the
 *   mountain. Scrubbed, so it runs backwards on the way up.
 * Reduced motion: no pin, no letter fade; the static layout.
 */
const COLS = 8;
const ease = [0.22, 1, 0.36, 1] as const;

const lineV: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.035 } } };
const charV: Variants = {
  hidden: { opacity: 0, y: "0.25em" },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const fadeV = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease } },
});

function Letters({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span variants={lineV} className={className} aria-hidden>
      {text.split("").map((c, i) => (
        <motion.span key={i} variants={charV} className="inline-block whitespace-pre">
          {c}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function Hero() {
  const { hero } = home;
  const [first, second] = hero.lines;
  const [bodyA, bodyB] = hero.body;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // camera: start high in the cloud, drop to the peak
  const imgY = useTransform(p, [0, 1], ["0%", "-26%"]);
  const imgScale = useTransform(p, [0, 1], [1.12, 1]);
  // headline lifts away; sign-off settles over the mountain
  const copyY = useTransform(p, [0, 0.55], ["0vh", "-38vh"]);
  const copyOpacity = useTransform(p, [0.15, 0.5], [1, 0]);
  const signOpacity = useTransform(p, [0.55, 0.8], [0, 1]);
  const signY = useTransform(p, [0.55, 0.8], [16, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className={reduce ? "relative" : "relative h-[200svh]"}
      aria-label={hero.heading}
    >
      <motion.div
        initial={reduce ? false : "hidden"}
        animate="shown"
        className="sticky top-[60px] isolate h-[calc(100svh-60px)] max-h-[1000px] min-h-[600px] overflow-hidden bg-[#3b5468] text-white"
      >
        <motion.div
          className="absolute inset-x-0 top-0 -z-20 h-[135%] origin-top"
          style={reduce ? undefined : { y: imgY, scale: imgScale }}
        >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="(max-aspect-ratio: 3/2) 206vh, 100vw"
            className="object-cover object-[38%_100%]"
          />
        </motion.div>
        {/* Keeps white type legible on the pale sky; fades into the page. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(10_14_20/0.35),rgb(10_14_20/0.08)_45%,rgb(10_14_20/0.2)_78%,var(--background))]"
        />

        {/* Column lines. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid grid-cols-4 px-5 md:px-8 lg:grid-cols-8">
          {Array.from({ length: COLS }, (_, i) => (
            <span key={i} className={i >= 4 ? "hidden border-l border-white/15 lg:block" : "border-l border-white/15"} />
          ))}
        </div>

        <motion.div
          className="grid h-full grid-cols-4 content-center px-5 md:px-8 lg:grid-cols-8"
          style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          {/* full-width rules: above the headline, and between headline and body */}
          <span aria-hidden className="col-span-full -mx-5 mb-8 border-t border-white/15 md:-mx-8 lg:mb-10" />
          <h1 className="type-hero col-span-4 uppercase lg:col-span-8 lg:grid lg:grid-cols-8">
            <span className="sr-only">{hero.heading}</span>
            <Letters text={first} className="block lg:col-span-4 lg:col-start-3" />
            <Letters text={second} className="block lg:col-span-5 lg:col-start-4 lg:mt-[0.3em]" />
          </h1>
          <span aria-hidden className="col-span-full -mx-5 mt-8 border-t border-white/15 md:-mx-8 lg:mt-10" />
          <motion.div variants={fadeV(0.7)} className="col-span-4 pt-8 lg:col-span-3 lg:col-start-5 lg:pt-10">
            <p className="type-lead max-w-[30rem] text-pretty text-white/90">
              {bodyA} <span className="lg:block lg:whitespace-nowrap lg:pl-[22%]">{bodyB}</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={primaryCta.href} size="sm">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={hero.secondary.href} variant="secondary" size="sm" className="border-white/40 text-white">
                {hero.secondary.label}
              </ButtonLink>
            </div>
          </motion.div>
        </motion.div>

        {!reduce && (
          <motion.p
            aria-hidden
            className="type-label pointer-events-none absolute inset-x-0 top-[34%] text-center text-[0.9375rem] text-white md:text-base"
            style={{ opacity: signOpacity, y: signY }}
          >
            {site.signoff.split(". ").map((s, i, a) => (
              <span key={s} className="block">
                {i < a.length - 1 ? `${s}.` : s}
              </span>
            ))}
          </motion.p>
        )}

        <a
          href={hero.image.credit.href}
          target="_blank"
          rel="noreferrer"
          className="absolute right-4 bottom-3 text-[11px] text-white/50 transition-colors duration-150 hover:text-white md:right-8"
        >
          {hero.image.credit.label}
        </a>
      </motion.div>
    </section>
  );
}
