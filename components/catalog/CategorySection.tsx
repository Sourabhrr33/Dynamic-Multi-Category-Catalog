import { getCategoryMeta } from "@/lib/categoryMeta";
import { ItemGrid } from "@/components/catalog/ItemGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { CatalogItem, CategorySlug } from "@/types/catalog";

type CategorySectionProps = {
  category: CategorySlug;
  items: CatalogItem[];
  priority?: boolean;
};

export function CategorySection({ category, items, priority = false }: CategorySectionProps) {
  const meta = getCategoryMeta(category);

  return (
    <section id={category} aria-labelledby={`heading-${category}`} className="scroll-mt-24">
      <ScrollReveal>
        <SectionHeading
          title={<span id={`heading-${category}`}>{meta.label}</span>}
          description={meta.description}
        />
      </ScrollReveal>
      <div className="mt-10">
        <ItemGrid items={items} priorityCount={priority ? 2 : 0} />
      </div>
    </section>
  );
}
