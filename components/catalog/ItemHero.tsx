"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { CatalogItem } from "@/types/catalog";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function ItemHero({ item }: { item: CatalogItem }) {
  const hasImage = Boolean(item.image);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 40 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 40 });

  const gradientX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const gradientY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);
  // Base opacity on hover movement to give dynamic feel

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink/5 sm:aspect-[5/6] lg:aspect-[4/5] group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {hasImage ? (
        <Image
          src={item.image}
          alt={`${item.itemname} — ${item.categoryLabel}`}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
          priority
        />
      ) : (
        <div
          role="img"
          aria-label={`${item.itemname} — image unavailable`}
          className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted"
        >
          <ImageOff className="h-10 w-10" aria-hidden />
          <span className="text-caption uppercase tracking-wider">No image available</span>
        </div>
      )}
      
      {/* Glare/Glassmorphism Reflection Layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100 mix-blend-overlay"
        style={{
          background: "radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)",
          //@ts-ignore
          "--gx": gradientX,
          "--gy": gradientY,
        }}
      />
      
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 rounded-2xl ring-1 ring-inset ring-black/10 dark:ring-white/10" />
    </div>
  );
}
