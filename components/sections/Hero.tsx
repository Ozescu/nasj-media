"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { DURATION, EASE } from "@/lib/motion";
import { site } from "@/lib/content";
import { MaskLines } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Accent } from "@/components/ui/Eyebrow";
import { WeavePattern } from "@/components/ui/WeavePattern";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll-linked exit: content lifts and dims, the weave drifts slower (parallax).
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], reduce ? [1, 1] : [1, 0.2]);
  const weaveY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 160]);

  // A soft bronze light that follows the pointer.
  const px = useMotionValue(0.62);
  const py = useMotionValue(0.38);
  const sx = useSpring(px, { stiffness: 50, damping: 20 });
  const sy = useSpring(py, { stiffness: 50, damping: 20 });
  const glowLeft = useTransform(sx, (v) => `${v * 100}%`);
  const glowTop = useTransform(sy, (v) => `${v * 100}%`);

  function onPointerMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DURATION.slow, ease: EASE, delay },
  });

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-end overflow-hidden border-b border-ivory/[0.08]"
    >
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ y: weaveY }}>
        <WeavePattern />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(17,17,17,0)_0%,rgba(17,17,17,0.85)_70%)]"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute size-[640px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(165,140,112,0.22),rgba(165,140,112,0))]"
        style={{ left: glowLeft, top: glowTop }}
      />

      <motion.div
        className="relative mx-auto w-full max-w-[1400px] px-5 pt-[clamp(72px,10vw,140px)] pb-14 md:px-12"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          {...fadeIn(0.5)}
          className="mb-[clamp(40px,6vw,72px)] flex flex-wrap justify-between gap-3 text-xs tracking-[0.22em] text-muted"
        >
          <span>CREATIVE · MEDIA · GROWTH</span>
          <span>WORKING WORLDWIDE</span>
        </motion.div>

        <MaskLines
          as="h1"
          id="hero-title"
          trigger="mount"
          delay={0.1}
          className="font-display text-[clamp(64px,12.6vw,212px)] leading-[0.88] font-bold tracking-[-0.065em]"
          lines={[
            "We weave",
            <Accent key="ideas" className="pl-[clamp(0px,9vw,160px)] tracking-[-0.03em]">
              ideas
            </Accent>,
            "into growth.",
          ]}
        />

        <motion.div
          {...fadeIn(0.7)}
          className="mt-[clamp(40px,5vw,72px)] flex flex-wrap items-end justify-between gap-8"
        >
          <p className="max-w-[480px] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-ivory-soft">
            {site.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#work" variant="ghost" arrow={false}>
              See the work
            </ButtonLink>
            <Magnetic>
              <ButtonLink href="#contact">Start a project</ButtonLink>
            </Magnetic>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          {...fadeIn(1)}
          className="mt-14 inline-flex items-center gap-3.5 text-[11px] tracking-[0.24em] text-muted"
        >
          <span aria-hidden="true" className="relative h-11 w-px overflow-hidden bg-ivory/15">
            <span className="animate-cue absolute inset-0 bg-bronze" />
          </span>
          SCROLL
        </motion.a>
      </motion.div>
    </section>
  );
}
