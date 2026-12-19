import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-bronze text-obsidian hover:bg-ivory",
  ghost: "border border-ivory/30 text-ivory hover:border-ivory",
  dark: "bg-obsidian text-ivory hover:bg-ivory hover:text-obsidian",
} as const;

const sizes = {
  sm: "px-5 py-3.5 text-[13px]",
  md: "px-6 py-[18px] text-[13px]",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2.5 font-semibold uppercase tracking-[0.1em] transition-colors duration-300",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-500 ease-[var(--ease-weave)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={2}
        />
      )}
    </a>
  );
}
