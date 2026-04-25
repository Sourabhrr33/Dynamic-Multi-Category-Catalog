import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CommandMenu } from "@/components/ui/CommandMenu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <Container as="nav" className="flex h-16 items-center justify-between gap-4" aria-label="Primary">
        <Link
          href="/"
          className="group flex-shrink-0 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-md"
        >
          <span
            aria-hidden
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent text-bg font-display text-[15px] leading-none"
          >
            C
          </span>
          <span className="hidden sm:inline font-display text-[17px] tracking-tight text-ink">The Catalog</span>
        </Link>
        <div className="flex flex-1 justify-center sm:justify-end sm:flex-none">
          <CommandMenu />
        </div>
        <div className="flex flex-shrink-0 items-center justify-end gap-2">
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
