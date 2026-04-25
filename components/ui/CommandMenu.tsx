"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, Command, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { getCatalog } from "@/lib/data";
import { getCategoryMeta } from "@/lib/categoryMeta";
import { cn } from "@/lib/cn";

export function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMac, setIsMac] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Detect OS for shortcut key display
  useEffect(() => {
    if (typeof window !== "undefined") {
      const platform = window.navigator?.platform || window.navigator?.userAgent || "";
      setIsMac(platform.toUpperCase().indexOf("MAC") >= 0);
    }
  }, []);

  const catalog = getCatalog();

  // Handle Cmd+K / Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Handle Escape
  useEffect(() => {
    if (!isOpen) return;
    const down = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      // Timeout needed for framer-motion presence
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Search logic
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const search = query.toLowerCase();
    return catalog
      .filter((item) => {
        return (
          item.itemname.toLowerCase().includes(search) ||
          item.categoryLabel.toLowerCase().includes(search) ||
          item.tagline.toLowerCase().includes(search)
        );
      })
      .slice(0, 5); // Limit to top 5 results to keep UI clean
  }, [query, catalog]);

  // Handle arrow keys navigation & enter
  useEffect(() => {
    if (!isOpen) return;
    const down = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % (results.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + (results.length || 1)) % (results.length || 1));
      } else if (e.key === "Enter" && results.length > 0) {
        e.preventDefault();
        const selected = results[activeIndex];
        if (selected) {
          setIsOpen(false);
          router.push(`/${selected.category}/${selected.slug}`);
        }
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [isOpen, results, activeIndex, router]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="group flex h-9 w-9 sm:w-64 items-center sm:justify-between justify-center gap-2 rounded-xl border border-border/60 bg-surface/50 px-0 sm:px-3 text-sm text-muted shadow-sm transition-all hover:border-ink/20 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label="Search catalog"
      >
        <span className="flex items-center gap-2">
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search catalog...</span>
        </span>
        <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded bg-bg px-1.5 font-sans text-[10px] font-medium text-muted/80 opacity-100 group-hover:text-ink">
          {isMac ? <Command className="h-3 w-3" /> : <span className="text-[11px] leading-none uppercase tracking-wider">Ctrl</span>}
          <span>K</span>
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] sm:pt-[20vh]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-bg/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-[90%] sm:max-w-xl overflow-hidden rounded-2xl border border-border/80 bg-surface text-ink shadow-[0_16px_70px_-15px_rgba(0,0,0,0.1),0_0_1px_rgba(0,0,0,0.05)] mx-auto"
            >
              <div className="flex items-center border-b border-border/50 px-4 py-3">
                <Search className="h-5 w-5 text-muted" aria-hidden />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  className="w-full bg-transparent px-3 py-1 text-[16px] outline-none placeholder:text-muted/70"
                  placeholder="Search cars, bikes, items..."
                  autoComplete="off"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="cmd-results"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded px-1 text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              {query && results.length === 0 && (
                <div className="p-6 text-center text-[15px] text-muted">
                  No results found for &quot;{query}&quot;.
                </div>
              )}

              {results.length > 0 && (
                <div id="cmd-results" className="max-h-[60vh] overflow-y-auto p-2" role="listbox">
                  {results.map((item, index) => {
                    const meta = getCategoryMeta(item.category);
                    const isSelected = index === activeIndex;
                    return (
                      <button
                        key={item.id}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setIsOpen(false);
                          router.push(`/${item.category}/${item.slug}`);
                        }}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors",
                          isSelected ? "bg-ink/[0.04]" : "hover:bg-ink/[0.02]"
                        )}
                      >
                        <div className="flex items-center gap-3 w-full">
                          <div
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-bg transition-colors",
                              isSelected && "border-accent/40 text-accent"
                            )}
                          >
                            <meta.icon className="h-5 w-5" />
                          </div>
                          <div className="flex flex-col min-w-0 flex-1">
                            <span className="font-display text-[17px] truncate text-ink">
                              {item.itemname}
                            </span>
                            <span className="text-caption truncate text-muted">
                              {item.categoryLabel}
                            </span>
                          </div>
                          {isSelected && (
                            <ArrowRight className="h-4 w-4 shrink-0 text-muted motion-safe:animate-fade-up" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Footer */}
              {!query && (
                <div className="flex flex-col sm:flex-row items-center justify-between border-t border-border/40 bg-surface/50 px-4 py-3 text-[12px] text-muted">
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1"><kbd className="rounded border border-border/80 bg-bg px-1 shrink-0 font-sans">↑</kbd> <kbd className="rounded border border-border/80 bg-bg px-1 shrink-0 font-sans">↓</kbd> to navigate</span>
                    <span className="flex items-center gap-1"><kbd className="rounded border border-border/80 bg-bg px-1 shrink-0 font-sans">↵</kbd> to select</span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <kbd className="rounded border border-border/80 bg-bg px-1 shrink-0 font-sans">esc</kbd> to close
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
