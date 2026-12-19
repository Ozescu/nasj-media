"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { services, type ServiceVisual } from "@/lib/content";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { Accent, Eyebrow } from "@/components/ui/Eyebrow";

export function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = services[active];

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const keys: Record<string, number> = {
      ArrowDown: (i + 1) % services.length,
      ArrowRight: (i + 1) % services.length,
      ArrowUp: (i - 1 + services.length) % services.length,
      ArrowLeft: (i - 1 + services.length) % services.length,
      Home: 0,
      End: services.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    setActive(keys[e.key]);
    tabs.current[keys[e.key]]?.focus();
  }

  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 py-[clamp(96px,11vw,160px)] md:px-12">
        <div className="mb-[clamp(48px,6vw,80px)] flex flex-wrap items-end justify-between gap-6">
          <MaskLines
            id="services-title"
            className="font-display text-[clamp(44px,6vw,96px)] leading-[0.92] font-bold tracking-[-0.055em]"
            lines={["Four disciplines.", <Accent key="f">One fabric.</Accent>]}
          />
          <Reveal>
            <Eyebrow>(02) — Services</Eyebrow>
          </Reveal>
        </div>

        <div className="flex flex-wrap gap-[clamp(32px,5vw,80px)]">
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            className="min-w-0 flex-[1_1_420px] border-t border-ivory/[0.14]"
          >
            {services.map((s, i) => {
              const on = i === active;
              return (
                <Reveal key={s.id} delay={i * 0.08} y={20}>
                  <button
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${s.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${s.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={cn(
                      "flex w-full items-baseline gap-6 border-b border-ivory/[0.14] py-7 text-left transition-[color,padding] duration-500 ease-[var(--ease-weave)] hover:pl-3",
                      on ? "text-ivory" : "text-muted",
                    )}
                  >
                    <span className={cn("w-9 flex-none font-serif text-[22px] italic", on ? "text-bronze" : "text-stone")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-[clamp(26px,2.8vw,42px)] leading-[1.05] font-bold tracking-[-0.04em]">
                      {s.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2.5 rounded-full border transition-colors duration-300",
                        on ? "border-bronze bg-bronze" : "border-stone",
                      )}
                    />
                  </button>
                </Reveal>
              );
            })}
          </div>

          <div className="min-w-0 flex-[1_1_440px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                id={`panel-${current.id}`}
                aria-labelledby={`tab-${current.id}`}
                className="flex flex-col gap-7"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <ServiceArt kind={current.visual} />
                <p className="font-serif text-[clamp(26px,2.4vw,34px)] leading-[1.2]">{current.statement}</p>
                <p className="text-[17px] leading-relaxed text-muted">{current.summary}</p>
                <motion.ul
                  className="grid gap-x-6 text-[15px] sm:grid-cols-2"
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
                >
                  {current.deliverables.map((d) => (
                    <motion.li
                      key={d}
                      className="border-t border-ivory/[0.12] py-3.5"
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      {d}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Line drawings that weave themselves in. */
function ServiceArt({ kind }: { kind: ServiceVisual }) {
  const reduce = useReducedMotion();
  const draw = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 1.2, ease: EASE, delay },
        };
  const faint = "rgba(233,229,222,0.18)";

  return (
    <svg viewBox="0 0 480 240" className="w-full" fill="none" aria-hidden="true">
      {kind === "strategy" && (
        <>
          <g stroke={faint}>
            <path d="M0 40H480M0 100H480M0 160H480M0 220H480" />
            <path d="M60 0V240M160 0V240M260 0V240M360 0V240M460 0V240" />
          </g>
          <motion.path {...draw(0.1)} d="M0 220H60V160H160V100H260V40H360V100H460" stroke="#A58C70" strokeWidth={2.5} />
          <circle cx="460" cy="100" r="7" fill="#A58C70" />
        </>
      )}
      {kind === "creative" && (
        <>
          <motion.rect {...draw(0)} x="20" y="60" width="200" height="150" stroke="rgba(233,229,222,0.2)" />
          <motion.rect {...draw(0.12)} x="140" y="40" width="200" height="150" stroke="rgba(233,229,222,0.4)" />
          <motion.rect {...draw(0.24)} x="260" y="20" width="200" height="150" stroke="#A58C70" strokeWidth={2} />
          <path d="M20 230H460" stroke={faint} strokeDasharray="2 8" />
        </>
      )}
      {kind === "media" && (
        <>
          <motion.path
            {...draw(0.1)}
            d="M120 120L300 30M120 120L380 70M120 120L440 120M120 120L380 170M120 120L300 210"
            stroke="rgba(233,229,222,0.28)"
          />
          <g fill="#1C1B19" stroke="rgba(233,229,222,0.5)">
            <circle cx="300" cy="30" r="8" />
            <circle cx="380" cy="70" r="8" />
            <circle cx="440" cy="120" r="8" />
            <circle cx="380" cy="170" r="8" />
            <circle cx="300" cy="210" r="8" />
          </g>
          <circle cx="120" cy="120" r="20" fill="#A58C70" />
          <circle cx="120" cy="120" r="44" stroke="#A58C70" strokeOpacity={0.4} />
          <circle cx="120" cy="120" r="72" stroke="#A58C70" strokeOpacity={0.18} />
        </>
      )}
      {kind === "growth" && (
        <>
          <path d="M0 230H480" stroke={faint} />
          <g stroke="rgba(233,229,222,0.12)">
            <path d="M120 0V230M240 0V230M360 0V230" />
          </g>
          <motion.path
            {...draw(0.3)}
            d="M0 226C80 222 160 214 240 204S400 184 480 176"
            stroke="rgba(233,229,222,0.3)"
            strokeDasharray="3 6"
          />
          <motion.path
            {...draw(0.1)}
            d="M0 220C80 215 140 200 200 180S300 120 360 80 440 24 480 14"
            stroke="#A58C70"
            strokeWidth={2.5}
          />
          <circle cx="474" cy="16" r="7" fill="#A58C70" />
        </>
      )}
    </svg>
  );
}
