import { principles } from "@/lib/content";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { Accent, Eyebrow } from "@/components/ui/Eyebrow";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[1400px] px-5 py-[clamp(96px,12vw,176px)] md:px-12">
      <div className="grid gap-14 md:grid-cols-3">
        <Reveal>
          <Eyebrow>(01) — About</Eyebrow>
        </Reveal>
        <div className="min-w-0 md:col-span-2">
          <MaskLines
            id="about-title"
            className="font-display text-[clamp(44px,6.4vw,104px)] leading-[0.92] font-bold tracking-[-0.055em]"
            lines={[
              <>
                <Accent>Nasj</Accent>{" "}
                <span lang="ar" className="align-middle text-[0.42em] font-medium tracking-normal text-muted">
                  نسج
                </span>
              </>,
              "means to weave.",
            ]}
          />
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-[760px] text-[clamp(19px,1.7vw,24px)] leading-normal text-ivory-soft">
              Strong brands aren&apos;t made from one idea. They&apos;re woven from many: strategy, creativity,
              storytelling and media, held together by execution.{" "}
              <span className="text-ivory">
                We connect the threads most companies keep apart, so every piece of work pulls in the same direction.
              </span>
            </p>
          </Reveal>
        </div>
      </div>

      <ul className="mt-[clamp(64px,8vw,112px)] grid border-t border-ivory/[0.12] md:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.1} className="pt-8 pr-8">
              <p aria-hidden="true" className="mb-3 font-serif text-[32px] italic text-bronze">
                {p.numeral}
              </p>
              <h3 className="mb-2.5 font-display text-2xl font-bold tracking-[-0.03em]">{p.title}</h3>
              <p className="leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
