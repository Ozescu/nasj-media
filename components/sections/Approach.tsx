"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { steps } from "@/lib/content";
import { EASE } from "@/lib/motion";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { Accent, Eyebrow } from "@/components/ui/Eyebrow";

export function Approach() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="approach" aria-labelledby="approach-title" className="border-t border-ivory/[0.08]">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-start gap-[clamp(40px,6vw,96px)] px-5 py-[clamp(96px,11vw,160px)] md:px-12">
        <div className="min-w-0 flex-[1_1_360px] md:sticky md:top-32">
          <Reveal>
            <Eyebrow className="mb-6">(04) — Approach</Eyebrow>
          </Reveal>
          <MaskLines
            id="approach-title"
            className="font-display text-[clamp(44px,5.4vw,88px)] leading-[0.92] font-bold tracking-[-0.055em]"
            lines={["From a single", "thread to", <Accent key="f">the whole fabric.</Accent>]}
          />
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-[420px] text-[17px] leading-relaxed text-muted">
              Four steps that turn an idea into an outcome you can measure.
            </p>
          </Reveal>
        </div>

        <ol ref={list} className="relative min-w-0 flex-[1_1_480px] pl-9">
          <li aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-ivory/[0.14]">
            <motion.span
              className="absolute inset-0 origin-top bg-bronze"
              style={{ scaleY: reduce ? 1 : fill }}
            />
          </li>
          {steps.map((s, i) => (
            <li key={s.n} className="pb-[72px] last:pb-0">
              <Reveal className="flex flex-col gap-[18px]">
                <StepGlyph index={i} />
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-[26px] italic text-bronze">{s.n}</span>
                  <h3 className="font-display text-[clamp(32px,3.4vw,52px)] font-bold tracking-[-0.045em]">{s.title}</h3>
                </div>
                <p className="max-w-[520px] text-lg leading-relaxed text-ivory-soft">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** One thread, two crossing, a small weave, then the full fabric. */
function StepGlyph({ index }: { index: number }) {
  const reduce = useReducedMotion();
  const draw = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true },
          transition: { duration: 1, ease: EASE, delay },
        };
  const ivory = "#E9E5DE";
  const bronze = "#A58C70";

  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <rect
        x="0.5"
        y="0.5"
        width="95"
        height="95"
        stroke={index === 3 ? bronze : "rgba(233,229,222,0.14)"}
        fill={index === 3 ? bronze : "none"}
      />
      {index === 0 && (
        <>
          <motion.path {...draw()} d="M8 48H88" stroke={bronze} strokeWidth={2} />
          <circle cx="48" cy="48" r="5" fill={bronze} />
        </>
      )}
      {index === 1 && (
        <>
          <motion.path {...draw()} d="M8 48H88" stroke={bronze} strokeWidth={2} />
          <motion.path {...draw(0.2)} d="M48 8V44M48 52V88" stroke={ivory} strokeWidth={2} />
        </>
      )}
      {index === 2 && (
        <>
          <motion.path {...draw()} d="M8 28H44M52 28H88M8 48H24M32 48H64M72 48H88M8 68H44M52 68H88" stroke={bronze} strokeWidth={2} />
          <motion.path {...draw(0.2)} d="M28 8V44M28 52V88M48 8V24M48 32V64M48 72V88M68 8V44M68 52V88" stroke={ivory} strokeWidth={2} />
        </>
      )}
      {index === 3 && (
        <>
          <motion.path {...draw()} d="M8 20H88M8 36H88M8 52H88M8 68H88M8 84H88" stroke="#111111" strokeWidth={2} />
          <motion.path
            {...draw(0.2)}
            d="M20 8V16M20 24V48M20 56V80M36 12V32M36 40V64M36 72V92M52 8V16M52 24V48M52 56V80M68 12V32M68 40V64M68 72V92M84 8V16M84 24V48M84 56V80"
            stroke={ivory}
            strokeWidth={2}
          />
        </>
      )}
    </svg>
  );
}
