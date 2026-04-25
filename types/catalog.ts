export type CategorySlug = "cars" | "bikes" | "phones" | "computers";

export type ItemProp = {
  label: string;
  value: string;
};

export type RawCatalogItem = {
  itemname: string;
  category: string;
  image: string;
  itemprops: ItemProp[];
};

export type CatalogItem = {
  id: string;
  slug: string;
  itemname: string;
  category: CategorySlug;
  categoryLabel: string;
  image: string;
  tagline: string;
  itemprops: ItemProp[];
};

export type CategoryMeta = {
  slug: CategorySlug;
  label: string;
  description: string;
  accent: string;
};
