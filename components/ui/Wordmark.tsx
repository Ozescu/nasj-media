import { cn } from "@/lib/cn";

/**
 * NASJ wordmark: a heavy grotesk carries N, A, J; the S is a bronze serif italic,
 * the thread that runs through the name.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-block font-display font-extrabold leading-none tracking-[-0.06em]", className)}>
      <span className="sr-only">NASJ</span>
      <span aria-hidden="true">
        NA
        <span className="pr-[0.04em] font-serif text-[1.14em] font-normal italic tracking-normal text-bronze">S</span>J
      </span>
    </span>
  );
}
