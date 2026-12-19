import { cn } from "@/lib/cn";

/** Small section label, e.g. "(02) — SERVICES". */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-xs uppercase tracking-[0.22em] text-muted", className)}>{children}</p>;
}

/** Serif italic accent used for one word per heading. */
export function Accent({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("font-serif font-normal italic tracking-[-0.02em] text-bronze", className)}>{children}</span>
  );
}
