import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <p className="text-caption uppercase tracking-[0.24em] text-muted">404 · Not found</p>
      <h1 className="font-display text-display text-ink">That item isn&apos;t in the catalog.</h1>
      <p className="max-w-[48ch] text-[17px] leading-relaxed text-muted">
        The page or product you&apos;re looking for doesn&apos;t exist, or may have been
        retired from the showroom floor. Head back to the overview to browse the
        current line-up.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        ← Back to the catalog
      </Link>
    </Container>
  );
}
