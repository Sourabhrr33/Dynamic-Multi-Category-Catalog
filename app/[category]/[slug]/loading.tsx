import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container className="pt-10 sm:pt-14" role="status" aria-live="polite">
      <div className="mb-8 h-4 w-48 animate-pulse rounded bg-surface" aria-hidden />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div
            aria-hidden
            className="aspect-[4/5] w-full animate-pulse rounded-2xl bg-surface sm:aspect-[5/6] lg:aspect-[4/5]"
          />
        </div>
        <div className="lg:col-span-5 space-y-4">
          <div aria-hidden className="h-5 w-20 animate-pulse rounded-full bg-surface" />
          <div aria-hidden className="h-10 w-3/4 animate-pulse rounded bg-surface" />
          <div aria-hidden className="h-4 w-2/3 animate-pulse rounded bg-surface" />
          <div className="mt-10 space-y-3" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 w-full animate-pulse rounded bg-surface" />
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading item details…</span>
    </Container>
  );
}
