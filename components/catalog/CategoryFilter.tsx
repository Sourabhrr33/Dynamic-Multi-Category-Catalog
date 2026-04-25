"use client";

import Link from "next/link";
import { getCategoryMeta } from "@/lib/categoryMeta";
import type { CategorySlug } from "@/types/catalog";

type CategoryFilterProps = {
  categories: CategorySlug[];
};

export function CategoryFilter({ categories }: CategoryFilterProps) {
  return (
    <nav aria-label="Jump to category" className="flex flex-wrap gap-2">
      {categories.map((slug) => {
        const meta = getCategoryMeta(slug);
        const Icon = meta.icon;
        return (
          <Link
            key={slug}
            href={`#${slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface px-3.5 py-1.5 text-caption font-medium text-ink transition-[transform,background-color,border-color] duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-ink/40 hover:bg-ink/5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transform-none motion-reduce:transition-none"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {meta.label}
          </Link>
        );
      })}
    </nav>
  );
}
