import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="flex items-center gap-3 text-muted" role="status" aria-live="polite">
        <span
          aria-hidden
          className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-border border-t-ink"
        />
        <span className="text-[15px]">Loading catalog…</span>
      </div>
      <div
        aria-hidden
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-[320px] animate-pulse rounded-2xl border border-border/60 bg-surface"
          />
        ))}
      </div>
    </Container>
  );
}
