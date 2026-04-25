import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { CategorySlug } from "@/types/catalog";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  category?: CategorySlug;
  children: ReactNode;
};

const TINT: Record<CategorySlug, string> = {
  cars: "text-cars/90 bg-cars/10 ring-cars/20",
  bikes: "text-bikes/90 bg-bikes/10 ring-bikes/20",
  phones: "text-phones/90 bg-phones/10 ring-phones/20",
  computers: "text-computers/90 bg-computers/10 ring-computers/20",
};

export function Badge({ category, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-caption font-medium uppercase tracking-wider ring-1 ring-inset",
        category ? TINT[category] : "bg-ink/5 text-ink/80 ring-border",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
