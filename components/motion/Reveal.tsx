"use client";

import { motion } from "framer-motion";
import { DURATION, EASE } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Fades and lifts content in as it enters the viewport (once). */
export function Reveal({ children, className, delay = 0, y = 32 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DURATION.base, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

type MaskLinesProps = {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
  delay?: number;
  /** "view" reveals on scroll; "mount" plays immediately (hero). */
  trigger?: "view" | "mount";
};

/** Reveals each line from behind a mask, staggered. */
export function MaskLines({
  lines,
  as: Tag = "h2",
  id,
  className,
  delay = 0,
  trigger = "view",
}: MaskLinesProps) {
  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.1em] block overflow-hidden pr-[0.12em] pb-[0.1em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            {...(trigger === "mount"
              ? { animate: { y: "0%" } }
              : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -12% 0px" } })}
            transition={{ duration: DURATION.slow, ease: EASE, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
