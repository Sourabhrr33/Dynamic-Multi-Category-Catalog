import { ItemCard } from "@/components/catalog/ItemCard";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { cn } from "@/lib/cn";
import type { CatalogItem } from "@/types/catalog";

type ItemGridProps = {
  items: CatalogItem[];
  priorityCount?: number;
  className?: string;
};

export function ItemGrid({ items, priorityCount = 0, className }: ItemGridProps) {
  if (!items || items.length === 0) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-dashed border-border/80 bg-surface px-6 py-12 text-center"
      >
        <p className="text-[15px] text-muted">No items available in this category yet.</p>
      </div>
    );
  }

  return (
    <StaggerChildren
      className={cn(
        "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {items.map((item, index) => (
        <StaggerItem key={item.id}>
          <ItemCard item={item} priority={index < priorityCount} />
        </StaggerItem>
      ))}
    </StaggerChildren>
  );
}
