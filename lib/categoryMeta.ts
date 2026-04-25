import { Car, Bike, Smartphone, Laptop, type LucideIcon } from "lucide-react";
import type { CategorySlug, CategoryMeta } from "@/types/catalog";

type MetaWithIcon = CategoryMeta & { icon: LucideIcon };

export const CATEGORY_META: Record<CategorySlug, MetaWithIcon> = {
  cars: {
    slug: "cars",
    label: "Cars",
    description:
      "Sedans, SUVs, and supercars — machines engineered for the long drive and the quick getaway.",
    accent: "#D4763E",
    icon: Car,
  },
  bikes: {
    slug: "bikes",
    label: "Bikes",
    description:
      "Superbikes, tourers, and cruisers — pure mechanical theatre on two wheels.",
    accent: "#C5372E",
    icon: Bike,
  },
  phones: {
    slug: "phones",
    label: "Phones",
    description:
      "Flagship handsets with the cameras, silicon, and displays defining this generation.",
    accent: "#3E6BD4",
    icon: Smartphone,
  },
  computers: {
    slug: "computers",
    label: "Computers",
    description:
      "Laptops and workstations built for creators, engineers, and everyone in between.",
    accent: "#4A9970",
    icon: Laptop,
  },
};

export const CATEGORY_ORDER: CategorySlug[] = ["cars", "bikes", "phones", "computers"];

export function getCategoryMeta(slug: CategorySlug): MetaWithIcon {
  return CATEGORY_META[slug];
}

export function isCategorySlug(value: string): value is CategorySlug {
  return value in CATEGORY_META;
}
