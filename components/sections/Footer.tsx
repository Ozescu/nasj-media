"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { navLinks, site } from "@/lib/content";
import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, 0]);

  return (
    <footer ref={ref} className="mx-auto max-w-[1400px] overflow-hidden px-5 pt-[clamp(56px,7vw,96px)] pb-8 md:px-12">
      <motion.div style={{ y }} className="text-center">
        <Wordmark className="text-[clamp(96px,24vw,360px)] tracking-[-0.075em]" />
      </motion.div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-ivory/[0.12] pt-6 text-[13px] text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-7">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="thread-link hover:text-ivory">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="thread-link hover:text-ivory">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
