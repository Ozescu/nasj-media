"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { Accent, Eyebrow } from "@/components/ui/Eyebrow";
import { WeavePattern } from "@/components/ui/WeavePattern";

export function Work() {
  const scroller = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollXProgress } = useScroll({ container: scroller });
  const progress = useSpring(scrollXProgress, { stiffness: 120, damping: 30 });

  function scrollBy(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section id="work" aria-labelledby="work-title" className="py-[clamp(96px,11vw,160px)]">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8 px-5 md:px-12">
        <div>
          <Reveal>
            <Eyebrow className="mb-6">(03) — Selected work</Eyebrow>
          </Reveal>
          <MaskLines
            id="work-title"
            className="font-display text-[clamp(52px,8vw,132px)] leading-[0.88] font-bold tracking-[-0.06em]"
            lines={[
              <>
                Selected <Accent>work</Accent>
              </>,
            ]}
          />
        </div>
        <Reveal className="flex flex-col items-start gap-5 md:items-end">
          <p className="max-w-[340px] text-[13px] leading-relaxed text-muted md:text-right">
            Conceptual projects, shown as placeholders until real case studies are published. No clients or results
            are invented.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous projects"
              className="grid size-[52px] place-items-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-obsidian"
            >
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next projects"
              className="grid size-[52px] place-items-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-obsidian"
            >
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-label="Project gallery, scroll horizontally"
        className="no-scrollbar mt-[clamp(48px,6vw,80px)] flex snap-x snap-mandatory scroll-px-5 gap-[clamp(16px,2vw,32px)] overflow-x-auto px-5 pb-2 md:scroll-px-12 md:px-12"
      >
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            className={cn("flex-none snap-start", p.width, p.offset)}
            initial={reduce ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, amount: 0.25 }}
          >
            <a href="#contact" className="group flex flex-col gap-[18px]">
              {/* The trigger sits on the article: a fully clipped element never counts as "in view". */}
              <motion.div
                className="relative overflow-hidden"
                variants={{
                  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                  shown: { clipPath: "inset(0% 0% 0% 0%)" },
                }}
                transition={{ duration: 1.2, ease: EASE, delay: i * 0.08 }}
              >
                <div
                  className={cn(
                    "relative bg-surface transition-transform duration-1000 ease-[var(--ease-weave)] group-hover:scale-105 group-focus-visible:scale-105",
                    p.aspect,
                  )}
                >
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={`${p.title} — ${p.label}`}
                      fill
                      sizes="(min-width: 768px) 44vw, 86vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center">
                      <WeavePattern animated={false} className="absolute inset-0 opacity-60" />
                      <span className="relative text-[13px] text-muted">{p.label} — visual to come</span>
                    </div>
                  )}
                </div>
                <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-bronze px-6 py-5 text-[13px] font-semibold tracking-[0.1em] text-obsidian transition-transform duration-700 ease-[var(--ease-weave)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  DISCUSS A PROJECT LIKE THIS
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </div>
              </motion.div>
              <div className="flex justify-between gap-3 text-[11px] tracking-[0.2em] text-muted uppercase">
                <span>{p.label}</span>
                <span>{p.discipline}</span>
              </div>
              <h3 className="font-display text-[clamp(24px,2.4vw,36px)] leading-[1.05] font-bold tracking-[-0.04em]">
                {p.title} <span className="font-serif font-normal italic text-muted">— placeholder</span>
              </h3>
            </a>
          </motion.article>
        ))}
        <div aria-hidden="true" className="w-px flex-none" />
      </div>

      <div className="mx-auto mt-10 max-w-[1400px] px-5 md:px-12">
        <div aria-hidden="true" className="h-px bg-ivory/[0.12]">
          <motion.div className="h-px origin-left bg-bronze" style={{ scaleX: progress }} />
        </div>
      </div>
    </section>
  );
}
