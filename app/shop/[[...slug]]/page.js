import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ShopFilters from "./ShopFilters";
import { CatalogGridSkeleton } from "./loading";
import { revalidateCatalogAction } from "@/app/actions";
import {
  DEPARTMENTS,
  formatSlugLabel,
  getDepartmentBySlug,
  queryCatalog,
} from "@/lib/dummyjson";

const PAGE_SIZE = 8;

export async function generateMetadata({ params, searchParams }) {
  const { slug = [] } = await params;
  const { q = "" } = await searchParams;

  if (q) {
    return {
      title: `Search "${q}"`,
      description: `Browse products matching "${q}" in NextShop.`,
    };
  }
  if (slug.length === 2) {
    return {
      title: `${formatSlugLabel(slug[1])} — ${formatSlugLabel(slug[0])}`,
      description: `Shop ${formatSlugLabel(slug[1])} products with live filters and instant cart updates.`,
    };
  }
  if (slug.length === 1) {
    const dept = getDepartmentBySlug(slug[0]);
    return {
      title: dept ? dept.name : formatSlugLabel(slug[0]),
      description: dept?.description || "Department catalog.",
    };
  }
  return {
    title: "Shop All Departments",
    description: "Browse the complete NextShop DummyJSON product catalog.",
  };
}

async function CatalogResults({ basePath, slug, q, minRating, sort, page }) {
  const result = await queryCatalog({
    slug,
    q,
    minRating,
    sort,
    page,
    limit: PAGE_SIZE,
  });

  if (result.isInvalidRoute) {
    notFound();
  }

  const { products, total, currentPage, totalPages, cachedAt } = result;

  const buildPageHref = (targetPage) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (minRating) params.set("minRating", minRating);
    if (sort) params.set("sort", sort);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <div className="space-y-6">
      {/* Results Meta & On-Demand Cache Revalidation */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
        <p>
          Showing <strong>{products.length}</strong> of <strong>{total}</strong>{" "}
          matching product(s)
        </p>

        <form action={revalidateCatalogAction} className="flex items-center gap-2.5">
          <span>
            Cached at: <strong className="font-mono">{cachedAt}</strong>
          </span>
          <button
            type="submit"
            className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 font-semibold hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
          >
            Refresh Cache
          </button>
        </form>
      </div>

      {/* Empty State vs. Product Grid */}
      {products.length === 0 ? (
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-12 text-center space-y-3">
          <h2 className="text-lg font-bold">No products matched your filters</h2>
          <p className="text-sm text-slate-500">
            Try clearing your search keyword or lowering the minimum star rating.
          </p>
          <Link
            href={basePath}
            className="inline-block mt-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            Clear All Filters
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 4}
            />
          ))}
        </div>
      )}

      {/* Pagination Navigation */}
      {totalPages > 1 && (
        <nav
          aria-label="Catalog pagination"
          className="flex flex-wrap items-center justify-center gap-2 pt-4"
        >
          {currentPage > 1 ? (
            <Link
              href={buildPageHref(currentPage - 1)}
              className="min-h-11 inline-flex items-center px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-white dark:hover:bg-slate-900"
            >
              ← Previous
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="min-h-11 inline-flex items-center px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm opacity-40"
            >
              ← Previous
            </span>
          )}

          <span className="px-3 text-sm">
            Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
          </span>

          {currentPage < totalPages ? (
            <Link
              href={buildPageHref(currentPage + 1)}
              className="min-h-11 inline-flex items-center px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-white dark:hover:bg-slate-900"
            >
              Next →
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="min-h-11 inline-flex items-center px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm opacity-40"
            >
              Next →
            </span>
          )}
        </nav>
      )}
    </div>
  );
}

export default async function OptionalCatchAllShopPage({ params, searchParams }) {
  // Optional catch-all: slug is undefined on /shop, so default to []
  const { slug = [] } = await params;
  const { q = "", minRating = "", sort = "", page = "1" } = await searchParams;

  // Validate catch-all segments upfront so invalid URLs trigger not-found.js
  if (slug.length > 2) {
    notFound();
  }
  const activeDept = slug.length >= 1 ? getDepartmentBySlug(slug[0]) : null;
  if (slug.length >= 1 && !activeDept) {
    notFound();
  }
  const activeCategory = slug.length === 2 ? slug[1] : "";
  if (slug.length === 2 && !activeDept.categories.includes(activeCategory)) {
    notFound();
  }

  const basePath = slug.length > 0 ? `/shop/${slug.join("/")}` : "/shop";
  const filterKey = `${basePath}|${q}|${minRating}|${sort}|${page}`;

  const headingTitle = activeCategory
    ? formatSlugLabel(activeCategory)
    : activeDept
    ? activeDept.name
    : "All Products";

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Dynamic Breadcrumbs built from [[...slug]] */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link
          href="/shop"
          aria-current={slug.length === 0 ? "page" : undefined}
          className={slug.length === 0 ? "font-bold text-slate-900 dark:text-white" : "hover:underline"}
        >
          Shop
        </Link>
        {activeDept && (
          <>
            <span>/</span>
            <Link
              href={`/shop/${activeDept.slug}`}
              aria-current={slug.length === 1 ? "page" : undefined}
              className={
                slug.length === 1
                  ? "font-bold text-slate-900 dark:text-white"
                  : "hover:underline"
              }
            >
              {activeDept.name}
            </Link>
          </>
        )}
        {activeCategory && (
          <>
            <span>/</span>
            <span aria-current="page" className="font-bold text-slate-900 dark:text-white">
              {formatSlugLabel(activeCategory)}
            </span>
          </>
        )}
      </nav>

      {/* Heading & Department / Subcategory Pills */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {headingTitle}
          </h1>
          {activeDept && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {activeDept.description}
            </p>
          )}
        </div>

        {/* Sub-navigation pills driving [[...slug]] */}
        <div className="flex flex-wrap gap-2">
          <Link
            href="/shop"
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              slug.length === 0
                ? "bg-blue-600 text-white border-blue-600"
                : "border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900"
            }`}
          >
            All Departments
          </Link>

          {DEPARTMENTS.map((dept) => {
            const selected = activeDept?.slug === dept.slug && !activeCategory;
            return (
              <Link
                key={dept.slug}
                href={`/shop/${dept.slug}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  selected
                    ? "bg-blue-600 text-white border-blue-600"
                    : "border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900"
                }`}
              >
                {dept.name}
              </Link>
            );
          })}
        </div>

        {activeDept && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-500">Categories:</span>
            {activeDept.categories.map((cat) => {
              const isCatSelected = activeCategory === cat;
              return (
                <Link
                  key={cat}
                  href={`/shop/${activeDept.slug}/${cat}`}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                    isCatSelected
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500"
                  }`}
                >
                  {formatSlugLabel(cat)}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Search, Filter & Sort Controls */}
      <ShopFilters basePath={basePath} q={q} minRating={minRating} sort={sort} />

      {/* Suspense key re-triggers skeleton on every filter, sort, or page change */}
      <Suspense key={filterKey} fallback={<CatalogGridSkeleton />}>
        <CatalogResults
          basePath={basePath}
          slug={slug}
          q={q}
          minRating={minRating}
          sort={sort}
          page={page}
        />
      </Suspense>
    </main>
  );
}
