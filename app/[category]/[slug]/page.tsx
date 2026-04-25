import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ItemHero } from "@/components/catalog/ItemHero";
import { PropertyList } from "@/components/catalog/PropertyList";
import { FadeIn } from "@/components/motion/FadeIn";
import { getAdjacentItems, getCatalog, getItemBySlug } from "@/lib/data";
import { getCategoryMeta, isCategorySlug } from "@/lib/categoryMeta";

type Params = { category: string; slug: string };

export function generateStaticParams(): Params[] {
  return getCatalog().map((item) => ({
    category: item.category,
    slug: item.slug,
  }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isCategorySlug(params.category)) return { title: "Not found" };
  const item = getItemBySlug(params.category, params.slug);
  if (!item) return { title: "Not found" };
  const description =
    item.tagline ||
    `${item.itemname} — a ${item.categoryLabel.toLowerCase()} in The Catalog.`;
  return {
    title: item.itemname,
    description,
    openGraph: {
      title: `${item.itemname} · The Catalog`,
      description,
      images: [{ url: item.image }],
    },
  };
}

export default function ItemDetailPage({ params }: { params: Params }) {
  if (!isCategorySlug(params.category)) notFound();
  const item = getItemBySlug(params.category, params.slug);
  if (!item) notFound();

  const meta = getCategoryMeta(item.category);
  const { prev, next } = getAdjacentItems(item.category, item.slug);

  return (
    <article className="pt-10 sm:pt-14">
      <Container>
        <FadeIn>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-caption text-muted">
            <Link
              href="/"
              className="rounded px-1 -mx-1 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              Home
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <Link
              href={`/#${item.category}`}
              className="rounded px-1 -mx-1 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {meta.label}
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <span className="truncate text-ink">{item.itemname}</span>
          </nav>
        </FadeIn>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-24">
              <FadeIn>
                <ItemHero item={item} />
              </FadeIn>
            </div>
          </div>

          <div className="lg:col-span-5">
            <FadeIn delay={0.05}>
              <Badge category={item.category}>{item.categoryLabel}</Badge>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="mt-5 font-display text-h1 text-ink text-balance">{item.itemname}</h1>
            </FadeIn>
            {item.tagline ? (
              <FadeIn delay={0.12}>
                <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted text-pretty">
                  {item.tagline}
                </p>
              </FadeIn>
            ) : null}

            <FadeIn delay={0.18}>
              <section aria-labelledby="spec-heading" className="mt-10">
                <h2
                  id="spec-heading"
                  className="text-caption font-medium uppercase tracking-[0.22em] text-muted"
                >
                  Specifications
                </h2>
                <div className="mt-4">
                  <PropertyList items={item.itemprops} />
                </div>
              </section>
            </FadeIn>
          </div>
        </div>

        <nav
          aria-label={`Other ${meta.label.toLowerCase()}`}
          className="mt-24 grid grid-cols-1 gap-4 border-t border-border/60 pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              href={`/${prev.category}/${prev.slug}`}
              className="group flex flex-col gap-1 rounded-xl border border-border/70 bg-surface p-5 transition-colors hover:border-ink/30 hover:bg-ink/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span className="inline-flex items-center gap-1 text-caption uppercase tracking-[0.18em] text-muted">
                <ArrowLeft className="h-3 w-3" aria-hidden />
                Previous
              </span>
              <span className="font-display text-[22px] leading-tight tracking-tight text-ink">
                {prev.itemname}
              </span>
            </Link>
          ) : (
            <div aria-hidden />
          )}
          {next ? (
            <Link
              href={`/${next.category}/${next.slug}`}
              className="group flex flex-col items-end gap-1 rounded-xl border border-border/70 bg-surface p-5 text-right transition-colors hover:border-ink/30 hover:bg-ink/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span className="inline-flex items-center gap-1 text-caption uppercase tracking-[0.18em] text-muted">
                Next
                <ArrowRight className="h-3 w-3" aria-hidden />
              </span>
              <span className="font-display text-[22px] leading-tight tracking-tight text-ink">
                {next.itemname}
              </span>
            </Link>
          ) : (
            <div aria-hidden />
          )}
        </nav>
      </Container>
    </article>
  );
}
