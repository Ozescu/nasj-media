import { marqueeWords } from "@/lib/content";
import { cn } from "@/lib/cn";

/** The threads of the business, on a slow loop. Decorative: hidden from screen readers. */
export function Marquee() {
  const run = [...marqueeWords, ...marqueeWords];
  return (
    <div aria-hidden="true" className="overflow-hidden border-b border-ivory/[0.08] py-6">
      <div className="animate-marquee flex w-max items-baseline gap-11 font-display text-[clamp(28px,3vw,44px)] font-semibold tracking-[-0.03em] whitespace-nowrap">
        {[...run, ...run].map((w, i) => (
          <span key={i} className="flex items-baseline gap-11">
            <span className={cn(w.serif && "font-serif font-normal italic")}>{w.word}</span>
            <span className="text-bronze">×</span>
          </span>
        ))}
      </div>
    </div>
  );
}
