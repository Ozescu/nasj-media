import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/content";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bronze text-obsidian">
      <div className="mx-auto max-w-[1400px] px-5 py-[clamp(96px,12vw,176px)] md:px-12">
        <Reveal>
          <p className="mb-8 text-xs tracking-[0.22em]">(05) — CONTACT</p>
        </Reveal>
        <MaskLines
          id="contact-title"
          className="font-display text-[clamp(56px,10vw,168px)] leading-[0.86] font-bold tracking-[-0.065em]"
          lines={[
            "Have something",
            <span key="w" className="font-serif font-normal italic tracking-[-0.03em]">
              worth building?
            </span>,
          ]}
        />
        <Reveal
          delay={0.15}
          className="mt-[clamp(48px,6vw,80px)] flex flex-wrap items-end justify-between gap-8 border-t border-obsidian/30 pt-8"
        >
          <div className="flex flex-col gap-6">
            <p className="max-w-[440px] text-lg leading-normal">
              Tell us what you&apos;re working on. We&apos;ll tell you honestly how we can help.
            </p>
            {site.socials.length > 0 && (
              <ul className="flex flex-wrap gap-6 text-sm font-medium">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Magnetic>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex min-h-11 items-center gap-4 bg-obsidian px-8 py-6 font-display text-[clamp(18px,2vw,26px)] font-semibold tracking-[-0.02em] text-ivory transition-colors duration-300 hover:bg-ivory hover:text-obsidian"
            >
              {site.email}
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 text-bronze transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
