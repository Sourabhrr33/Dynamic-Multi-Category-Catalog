import raw from "@/data/catalog.json";
import { slugify } from "@/lib/slugify";
import { CATEGORY_ORDER, isCategorySlug } from "@/lib/categoryMeta";
import type { CatalogItem, CategorySlug, ItemProp } from "@/types/catalog";

type RawEntry = {
  itemname: string;
  category: string;
  image: string;
  tagline?: string;
  itemprops: ItemProp[];
};

function normalize(entry: RawEntry): CatalogItem | null {
  if (!entry?.itemname || !entry?.category) return null;
  const categorySlug = entry.category.toLowerCase();
  if (!isCategorySlug(categorySlug)) return null;
  const slug = slugify(entry.itemname);
  if (!slug) return null;
  return {
    id: `${categorySlug}-${slug}`,
    slug,
    itemname: entry.itemname,
    category: categorySlug,
    categoryLabel: entry.category,
    image: typeof entry.image === "string" ? entry.image : "",
    tagline: entry.tagline ?? "",
    itemprops: Array.isArray(entry.itemprops)
      ? entry.itemprops.filter((p) => p && typeof p.label === "string")
      : [],
  };
}

const CATALOG: readonly CatalogItem[] = Object.freeze(
  (raw as RawEntry[])
    .map(normalize)
    .filter((item): item is CatalogItem => item !== null),
);

export function getCatalog(): readonly CatalogItem[] {
  return CATALOG;
}

export function getItemsByCategory(category: CategorySlug): CatalogItem[] {
  return CATALOG.filter((item) => item.category === category);
}

export function getItemBySlug(category: CategorySlug, slug: string): CatalogItem | undefined {
  return CATALOG.find((item) => item.category === category && item.slug === slug);
}

export function getAdjacentItems(
  category: CategorySlug,
  slug: string,
): { prev: CatalogItem | null; next: CatalogItem | null } {
  const peers = getItemsByCategory(category);
  const index = peers.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = index > 0 ? peers[index - 1] ?? null : peers[peers.length - 1] ?? null;
  const next = index < peers.length - 1 ? peers[index + 1] ?? null : peers[0] ?? null;
  return { prev, next };
}

export function getCategories(): CategorySlug[] {
  return CATEGORY_ORDER.filter((slug) =>
    CATALOG.some((item) => item.category === slug),
  );
}

export function getCatalogCount(): number {
  return CATALOG.length;
}
