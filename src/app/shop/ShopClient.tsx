"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Grid3X3, List, ListOrdered, X, ChevronRight as ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { CategoryPills } from "@/components/CategoryPills";
import { categories, products, sortProducts, getChildCategories, getBreadcrumbs } from "@/lib/products";
import { subcategories, getSubcategoriesForCategory } from "@/lib/subcategories";
import type { SortOption } from "@/lib/products";

const PER_PAGE = 24;

interface ShopClientProps {
  initialCategory: string;
}

export function ShopClient({ initialCategory }: ShopClientProps) {
  const searchParams = useSearchParams();
  const [sort, setSort] = useState<SortOption>("default");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [activeSubcategory, setActiveSubcategory] = useState<string>("");
  const [page, setPage] = useState(1);

  const activeCategory = searchParams.get("category") ?? initialCategory;

  const relatedCategories = useMemo(() => {
    if (activeCategory === "all") return [];
    const children = getChildCategories(activeCategory);
    if (children.length > 0) return children;
    const cat = categories.find((c) => c.id === activeCategory);
    if (cat?.parentId) {
      return getChildCategories(cat.parentId);
    }
    return [];
  }, [activeCategory]);

  const filterByCategory = useMemo(() => {
    if (activeCategory === "all") return products;
    const childIds = getChildCategories(activeCategory).map((c) => c.id);
    return products.filter((p) => p.category === activeCategory || childIds.includes(p.category));
  }, [activeCategory]);

  const availableSubcategories = useMemo(() => {
    const set = new Set<string>();
    for (const p of filterByCategory) {
      if (p.subcategory) set.add(p.subcategory);
    }
    return subcategories.filter((s) => set.has(s.id));
  }, [filterByCategory]);

  const subcategoryFiltered = useMemo(
    () =>
      activeSubcategory
        ? filterByCategory.filter((p) => p.subcategory === activeSubcategory)
        : filterByCategory,
    [filterByCategory, activeSubcategory]
  );

  const sorted = useMemo(() => sortProducts(subcategoryFiltered, sort), [subcategoryFiltered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageProducts = useMemo(
    () => sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE),
    [sorted, safePage]
  );

  function goToPage(p: number) {
    setPage(Math.max(1, Math.min(p, totalPages)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const categoryInfo = categories.find((c) => c.id === activeCategory);
  const breadcrumbs = activeCategory !== "all" ? getBreadcrumbs(activeCategory) : [];

  return (
    <div className="section-padding mx-auto max-w-7xl">
      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <div className="mb-6 flex items-center gap-2 text-xs text-obsidian-500">
          <Link href="/shop" className="transition-colors hover:text-white">Shop</Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.id} className="flex items-center gap-2">
              <ArrowRight className="h-3 w-3" />
              <span className={i === breadcrumbs.length - 1 ? "text-obsidian-300" : "transition-colors hover:text-white"}>
                {i < breadcrumbs.length - 1 ? (
                  <Link href={`/shop?category=${crumb.id}`} className="transition-colors hover:text-white">{crumb.name}</Link>
                ) : (
                  crumb.name
                )}
              </span>
            </span>
          ))}
        </div>
      )}

      <div className="mb-10">
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent-light">
          {activeCategory === "all" ? "Collection" : (categoryInfo?.parentId ? categories.find(c => c.id === categoryInfo.parentId)?.name : "") || "Collection"}
        </p>
        <h1 className="mb-3 font-display text-4xl text-white sm:text-5xl">
          {categoryInfo && activeCategory !== "all"
            ? categoryInfo.name
            : "Shop All"}
        </h1>
        <p className="max-w-xl text-obsidian-400">
          {categoryInfo && activeCategory !== "all"
            ? categoryInfo.description
            : "Explore our full catalog of curated essentials."}
        </p>
      </div>

      <div className="mb-4">
        <CategoryPills active={activeCategory} />
      </div>

      {/* Related sub-category links */}
      {relatedCategories.length > 0 && activeCategory !== "all" && (
        <div className="mb-6 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium uppercase tracking-wider text-obsidian-500">Browse</span>
          {relatedCategories.map((child) => {
            const count = products.filter((p) => p.category === child.id).length;
            return (
              <Link
                key={child.id}
                href={`/shop?category=${child.id}`}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  activeCategory === child.id
                    ? "border-accent/40 bg-accent/10 text-accent-light"
                    : "border-white/[0.06] bg-white/[0.02] text-obsidian-500 hover:border-white/20 hover:text-obsidian-300"
                }`}
              >
                {child.name}
                <span className="ml-1.5 tabular-nums text-obsidian-600">
                  {count}
                </span>
              </Link>
            );
          })}
        </div>
      )}

      {/* Subcategory filter pills */}
      {availableSubcategories.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => { setActiveSubcategory(""); setPage(1); }}
            aria-pressed={!activeSubcategory}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
              !activeSubcategory
                ? "border-accent/40 bg-accent/10 text-accent-light shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                : "border-white/[0.06] bg-white/[0.02] text-obsidian-500 hover:border-white/20 hover:text-obsidian-300"
            }`}
          >
            All
            <span className={`ml-1.5 tabular-nums ${
              !activeSubcategory ? "text-accent-light/60" : "text-obsidian-600"
            }`}>
              {sorted.length}
            </span>
          </button>
          {availableSubcategories.map((sub) => {
            const count = filterByCategory.filter((p) => p.subcategory === sub.id).length;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => { setActiveSubcategory(sub.id); setPage(1); }}
                aria-pressed={activeSubcategory === sub.id}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  activeSubcategory === sub.id
                    ? "border-accent/40 bg-accent/10 text-accent-light shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                    : "border-white/[0.06] bg-white/[0.02] text-obsidian-500 hover:border-white/20 hover:text-obsidian-300"
                }`}
              >
                {sub.label}
                <span className={`ml-1.5 tabular-nums ${
                  activeSubcategory === sub.id ? "text-accent-light/60" : "text-obsidian-600"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {activeSubcategory && (
            <button
              type="button"
              onClick={() => setActiveSubcategory("")}
              aria-label="Clear subcategory filter"
              className="flex items-center gap-1.5 text-xs text-obsidian-500 transition-colors hover:text-white"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          )}
          <p role="status" aria-live="polite" className="text-xs tabular-nums text-obsidian-500">
            {sorted.length} product{sorted.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <ListOrdered className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian-500" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort products"
              className="appearance-none rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-8 text-sm text-obsidian-300 transition-colors focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30"
            >
              <option value="default" className="bg-obsidian-900">Default</option>
              <option value="bestselling" className="bg-obsidian-900">Best Selling</option>
              <option value="rating" className="bg-obsidian-900">Top Rated</option>
              <option value="price-asc" className="bg-obsidian-900">Price: Low to High</option>
              <option value="price-desc" className="bg-obsidian-900">Price: High to Low</option>
              <option value="newest" className="bg-obsidian-900">Newest</option>
              <option value="name" className="bg-obsidian-900">Name</option>
            </select>
          </div>

          <div className="flex rounded-full border border-white/10 bg-white/5 p-0.5">
            <button
              type="button"
              onClick={() => setView("grid")}
              className={`rounded-full p-2 transition-colors ${
                view === "grid" ? "bg-accent text-white" : "text-obsidian-400 hover:text-white"
              }`}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={`rounded-full p-2 transition-colors ${
                view === "list" ? "bg-accent text-white" : "text-obsidian-400 hover:text-white"
              }`}
              aria-label="List view"
              aria-pressed={view === "list"}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="glass-card py-16 text-center">
          <p className="text-obsidian-400">No products found.</p>
        </div>
      ) : (
        <>
          {view === "grid" ? (
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pageProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {pageProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage <= 1}
                aria-label="Previous page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-obsidian-400 transition-colors hover:border-accent/30 hover:text-white disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 7) {
                  pageNum = i + 1;
                } else if (safePage <= 4) {
                  pageNum = i + 1;
                } else if (safePage >= totalPages - 3) {
                  pageNum = totalPages - 6 + i;
                } else {
                  pageNum = safePage - 3 + i;
                }
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    aria-label={`Page ${pageNum}`}
                    aria-current={safePage === pageNum ? "page" : undefined}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                      safePage === pageNum
                        ? "bg-accent text-white"
                        : "border border-white/10 text-obsidian-400 hover:border-accent/30 hover:text-white"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage >= totalPages}
                aria-label="Next page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-obsidian-400 transition-colors hover:border-accent/30 hover:text-white disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}