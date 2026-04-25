import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import type { CatalogItem } from "@/types/catalog";

type ItemCardProps = {
  item: CatalogItem;
  priority?: boolean;
  className?: string;
};

export function ItemCard({ item, priority = false, className }: ItemCardProps) {
  const previewProps = item.itemprops?.slice(0, 2) ?? [];
  const hasImage = Boolean(item.image);

  return (
    <Card className={cn("h-full", className)}>
      {/* Absolute inset link for robust full-card clickability */}
      <Link
        href={`/${item.category}/${item.slug}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        aria-label={`View details for ${item.itemname}`}
      />
      
      <div className="flex h-full flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/5">
          {hasImage ? (
            <Image
              src={item.image}
              alt={`${item.itemname} — ${item.categoryLabel}`}
              fill
              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 85vw"
              className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
              priority={priority}
            />
          ) : (
            <div
              role="img"
              aria-label={`${item.itemname} — image unavailable`}
              className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted"
            >
              <ImageOff className="h-8 w-8" aria-hidden />
              <span className="text-caption uppercase tracking-wider">No image</span>
            </div>
          )}
          <div aria-hidden className="absolute inset-0 ring-1 ring-inset ring-black/5" />
        </div>
        <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6 bg-surface">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <Badge category={item.category}>{item.categoryLabel}</Badge>
              <ArrowUpRight
                className="h-4 w-4 text-muted transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                aria-hidden
              />
            </div>
            <h3 className="font-display text-[22px] leading-tight tracking-tight text-ink">
              {item.itemname}
            </h3>
          </div>
          {previewProps.length > 0 ? (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border/70 pt-4 text-[13px]">
              {previewProps.map((prop, idx) => (
                <div key={`${prop.label}-${idx}`} className="flex flex-col gap-0.5">
                  <dt className="text-caption uppercase tracking-wider text-muted">{prop.label}</dt>
                  <dd className="truncate text-ink tabular-nums">{prop.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
