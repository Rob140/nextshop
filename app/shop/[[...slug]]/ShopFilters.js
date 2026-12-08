import Form from "next/form";
import Link from "next/link";

export default function ShopFilters({
  basePath,
  q = "",
  minRating = "",
  sort = "",
}) {
  const hasActiveFilters = Boolean(q || minRating || sort);

  return (
    <search className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5">
      <Form
        action={basePath}
        aria-label="Filter and sort catalog products"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 items-end"
      >
        <div className="lg:col-span-5 flex flex-col gap-1.5">
          <label
            htmlFor="catalog-search"
            className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
          >
            Search Keywords
          </label>
          <input
            id="catalog-search"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Title, brand, or keyword..."
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="search"
            className="min-h-12 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
          />
        </div>

        <div className="lg:col-span-2 flex flex-col gap-1.5">
          <label
            htmlFor="catalog-rating"
            className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
          >
            Min Rating
          </label>
          <select
            id="catalog-rating"
            name="minRating"
            defaultValue={minRating}
            className="min-h-12 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
          >
            <option value="">Any Rating</option>
            <option value="4.5">★ 4.5 &amp; Up</option>
            <option value="4">★ 4.0 &amp; Up</option>
            <option value="3.5">★ 3.5 &amp; Up</option>
          </select>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-1.5">
          <label
            htmlFor="catalog-sort"
            className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
          >
            Sort By
          </label>
          <select
            id="catalog-sort"
            name="sort"
            defaultValue={sort}
            className="min-h-12 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
          >
            <option value="">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
            <option value="title-asc">Name: A to Z</option>
          </select>
        </div>

        <div className="lg:col-span-2 flex items-center gap-2">
          <button
            type="submit"
            className="min-h-12 flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Apply
          </button>

          {hasActiveFilters && (
            <Link
              href={basePath}
              className="min-h-12 inline-flex items-center px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Reset
            </Link>
          )}
        </div>
      </Form>
    </search>
  );
}
