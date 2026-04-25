import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 py-10">
      <Container className="flex flex-col items-start justify-between gap-3 text-caption text-muted sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} The Catalog — a frontend assignment build.</p>
        <p className="tabular-nums">
          Crafted with Next.js, TypeScript &amp; Tailwind.
        </p>
      </Container>
    </footer>
  );
}
