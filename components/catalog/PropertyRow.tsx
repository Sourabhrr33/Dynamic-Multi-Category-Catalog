import type { ItemProp } from "@/types/catalog";

export function PropertyRow({ prop }: { prop: ItemProp }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] items-baseline gap-6 border-b border-border/60 py-4 last:border-b-0">
      <dt className="text-caption uppercase tracking-[0.16em] text-muted">{prop.label}</dt>
      <dd className="text-[15px] leading-snug text-ink tabular-nums">{prop.value}</dd>
    </div>
  );
}
