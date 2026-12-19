"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { navLinks } from "@/lib/content";
import { EASE } from "@/lib/motion";
import { Wordmark } from "@/components/ui/Wordmark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Magnetic } from "@/components/motion/Magnetic";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock scroll and listen for Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      menuButton.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ivory/[0.08] bg-obsidian/75 backdrop-blur-lg">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3.5 md:px-12"
        >
          <a href="#top" aria-label="NASJ MEDIA, back to top" className="flex items-baseline gap-2.5">
            <Wordmark className="text-[28px]" />
            <span aria-hidden="true" className="text-[10px] tracking-[0.34em] text-muted">
              MEDIA
            </span>
          </a>

          <ul className="hidden items-center gap-10 text-sm font-medium md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="thread-link"
                  aria-current={active === l.href.slice(1) ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Magnetic>
              <ButtonLink href="#contact" size="sm">
                Start a project
              </ButtonLink>
            </Magnetic>
          </div>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex min-h-11 items-center gap-3 border border-ivory/25 px-4 text-[13px] tracking-[0.12em] md:hidden"
          >
            MENU
            <span aria-hidden="true" className="flex flex-col gap-[5px]">
              <span className="h-px w-[18px] bg-ivory" />
              <span className="h-px w-3 bg-bronze" />
            </span>
          </button>
        </nav>
      </header>

      {/* Rendered outside the header: its backdrop-filter would trap a fixed overlay. */}
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => closeButton.current?.focus(), []);

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col bg-obsidian px-5 pt-3.5 pb-8"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="flex items-center justify-between">
        <Wordmark className="text-[26px]" />
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 items-center gap-2 border border-ivory/25 px-4 text-[13px] tracking-[0.12em]"
        >
          CLOSE <X aria-hidden="true" className="size-4" />
        </button>
      </div>

      <nav aria-label="Mobile" className="mt-auto">
        <motion.ul
          className="flex flex-col gap-1 font-display text-[clamp(48px,14vw,72px)] leading-[1.05] font-bold tracking-[-0.05em]"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
        >
          {navLinks.map((l, i) => (
            <motion.li
              key={l.href}
              variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <a
                href={l.href}
                onClick={onClose}
                className={i === navLinks.length - 1 ? "font-serif font-normal italic text-bronze" : undefined}
              >
                {l.label}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </nav>

      <ButtonLink href="#contact" onClick={onClose} className="mt-10 justify-center">
        Start a project
      </ButtonLink>
    </motion.div>
  );
}
