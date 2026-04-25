import { CategorySection } from "@/components/catalog/CategorySection";
import { CategoryFilter } from "@/components/catalog/CategoryFilter";
import { Container } from "@/components/ui/Container";
import { getCategories, getItemsByCategory } from "@/lib/data";

export default function HomePage() {
  const categories = getCategories();

  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="border-b border-border/60 py-14 sm:py-20"
      >
        <Container>
          <h1
            id="hero-heading"
            className="max-w-[16ch] font-display text-display text-ink text-balance"
          >
            The Catalog.
          </h1>
          <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-muted text-pretty">
            Browse cars, bikes, phones, and computers. Tap any item to see its
            full specifications.
          </p>
          {categories.length > 0 ? (
            <div className="mt-8">
              <CategoryFilter categories={categories} />
            </div>
          ) : null}
        </Container>
      </section>

      <Container as="section" aria-labelledby="categories-heading" className="py-10 sm:py-14">
        {categories.length === 0 ? (
          <div
            role="status"
            className="rounded-2xl border border-dashed border-border/80 bg-surface px-6 py-12 text-center text-muted"
          >
            No categories available.
          </div>
        ) : (
          <div className="space-y-20 sm:space-y-28">
            {categories.map((category, index) => {
              const items = getItemsByCategory(category);
              return (
                <div key={category}>
                  <CategorySection
                    category={category}
                    items={items}
                    priority={index === 0}
                  />
                  {index < categories.length - 1 ? (
                    <hr
                      aria-hidden
                      className="mt-20 border-t border-border/60 sm:mt-24"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </Container>
    </>
  );
}
