"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { home, primaryCta } from "@/content";
import { ButtonLink, Container, TypedLines } from "@/components/ui";

/** Silent looping film. Stays on its first frame under reduced motion; can always be paused. */
function Film({ src, poster, reduce }: { src: string; poster: string; reduce: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (reduce) ref.current?.pause();
    else ref.current?.play().catch(() => {});
  }, [reduce]);
  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <button
        type="button"
        onClick={() => (playing ? ref.current?.pause() : ref.current?.play())}
        className="type-nav-sm absolute right-4 bottom-4 z-10 min-h-11 px-2 text-white/70 transition-colors hover:text-white md:right-7"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </>
  );
}

/**
 * Full-screen hero: film or photo behind, one text block at the lower left
 * on the same left edge as the sections below, so the subject stays clear.
 *
 * Motion, after Atlas:
 * - first load: the headline types itself out (TypedLines); the rest is just there;
 * - scroll: the screen holds while the camera drops out of the cloud to the
 *   peak; the headline lifts away and the peak is left
 *   alone on screen. Scrubbed, so it runs backwards on the way up.
 * Reduced motion: no pin, no letter fade; the static layout.
 */
export function Hero() {
  const { hero } = home;
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { video } = hero;
  // the pinned camera drop belongs to the photo; the film moves by itself
  const reduce = reduced || !!video;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // camera: start high in the cloud, drop to the peak
  const imgY = useTransform(p, [0, 1], ["0%", "-26%"]);
  const imgScale = useTransform(p, [0, 1], [1.12, 1]);
  // headline lifts away as the camera drops
  const copyY = useTransform(p, [0, 0.55], ["0vh", "-38vh"]);
  const copyOpacity = useTransform(p, [0.15, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className={reduce ? "relative -mt-[74px]" : "relative -mt-[74px] h-[200svh]"}
      aria-label={hero.heading}
    >
      <div
        className="sticky top-0 isolate h-svh min-h-[600px] overflow-hidden bg-black text-white"
      >
        {video ? <Film {...video} reduce={reduced} /> : <motion.div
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
        </motion.div>}
        {/* Keeps white type legible on the pale sky; fades into the page. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--background),rgb(0_0_0/0.55)_35%,transparent_75%),linear-gradient(to_right,rgb(0_0_0/0.45),transparent_70%)]"
          style={video ? undefined : { background: "linear-gradient(to bottom,rgb(10 14 20/0.35),rgb(10 14 20/0.08) 40%,rgb(10 14 20/0.5) 75%,var(--background))" }}
        />

        <motion.div className="h-full" style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
          <Container className="flex h-full flex-col justify-end pt-[74px] pb-20 md:pb-24">
            <h1 className="type-hero uppercase">
              <span className="sr-only">{hero.heading}</span>
              <TypedLines lines={hero.lines} />
            </h1>
            <div className="mt-6 md:mt-8">
              <p className="type-lead max-w-[36rem] text-pretty text-white md:text-[1.25rem] md:leading-[1.4]">{hero.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={primaryCta.href} size="sm">
                  {primaryCta.label}
                </ButtonLink>
                <ButtonLink href={hero.secondary.href} variant="secondary" size="sm" className="border-white/40 text-white">
                  {hero.secondary.label}
                </ButtonLink>
              </div>
            </div>
          </Container>
        </motion.div>

        {!video && <a
          href={hero.image.credit.href}
          target="_blank"
          rel="noreferrer"
          className="absolute right-4 bottom-3 text-[11px] text-white/50 transition-colors duration-150 hover:text-white md:right-8"
        >
          {hero.image.credit.label}
        </a>}
      </div>
    </section>
  );
}
