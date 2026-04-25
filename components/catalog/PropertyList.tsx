import { PropertyRow } from "@/components/catalog/PropertyRow";
import type { ItemProp } from "@/types/catalog";

export function PropertyList({ items }: { items?: ItemProp[] }) {
  if (!items || items.length === 0) {
    return (
      <p
        role="status"
        className="rounded-lg border border-dashed border-border/80 bg-surface px-4 py-3 text-sm text-muted"
      >
        No specifications available.
      </p>
    );
  }
  return (
    <dl className="border-t border-border/60">
      {items.map((prop, index) => (
        <PropertyRow key={`${prop.label}-${index}`} prop={prop} />
      ))}
    </dl>
  );
}
