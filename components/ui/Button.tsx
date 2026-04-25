import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 ease-out-expo disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const VARIANT: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-accent/90",
  ghost: "text-ink hover:bg-ink/5",
  outline: "border border-border text-ink hover:bg-ink/5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", className, children, ...rest },
  ref,
) {
  return (
    <button ref={ref} className={cn(BASE, VARIANT[variant], className)} {...rest}>
      {children}
    </button>
  );
});
