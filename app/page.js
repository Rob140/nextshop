import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "@/components/AddToCartButton";
import { revalidateCatalogAction } from "@/app/actions";
import {
  DEPARTMENTS,
  formatSlugLabel,
  formatUSD,
  getFeaturedHomeData,
} from "@/lib/dummyjson";

export default async function HomePage() {
  const { products, cachedAt } = await getFeaturedHomeData();
  const heroProduct = products[0];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Hero Banner */}
      <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
            Next.js 16 E-Commerce Portfolio Showcase
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Curated essentials, engineered for instant speed.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl">
            Explore 4 departments powered by optional catch-all routing, server-cached DummyJSON data, URL-driven filters, and a global <code>useReducer</code> + <code>useContext</code> cart.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/shop"
              className="min-h-12 inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
            >
              Shop Full Catalog →
            </Link>
            <Link
              href="/shop/electronics/smartphones"
              className="min-h-12 inline-flex items-center px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Smartphones (/shop/electronics/smartphones)
            </Link>
          </div>
        </div>

        {heroProduct && (
          <div className="lg:col-span-5 border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-6 space-y-4">
            <Link
              href={`/products/${heroProduct.id}`}
              className="block relative aspect-square max-h-64 mx-auto"
            >
              <Image
                src={heroProduct.thumbnail}
                alt={heroProduct.title}
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                priority
                className="object-contain"
              />
            </Link>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase font-semibold text-blue-600 dark:text-blue-400">
                  Top Rated Spotlight · ★ {Number(heroProduct.rating).toFixed(1)}
                </p>
                <h2 className="font-bold text-lg">
                  <Link href={`/products/${heroProduct.id}`} className="hover:underline">
                    {heroProduct.title}
                  </Link>
                </h2>
              </div>
              <span className="font-mono font-extrabold text-xl">
                {formatUSD(heroProduct.price)}
              </span>
            </div>
            <AddToCartButton product={heroProduct} fullWidth />
          </div>
        )}
      </section>

      {/* Browse by Department -> Optional Catch-All Links */}
      <section aria-labelledby="departments-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="departments-heading" className="text-2xl font-bold">
              Shop by Department
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Each department and subcategory resolves through one optional catch-all route: <code>app/shop/[[...slug]]/page.js</code>
            </p>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            View all departments →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEPARTMENTS.map((dept) => (
            <article
              key={dept.slug}
              className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <h3 className="font-bold text-base">
                  <Link
                    href={`/shop/${dept.slug}`}
                    className="hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {dept.name} →
                  </Link>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {dept.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                {dept.categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/shop/${dept.slug}/${cat}`}
                    className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    {formatSlugLabel(cat)}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Top-Rated Products + Live Cache Revalidation Bar */}
      <section aria-labelledby="featured-heading" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="text-2xl font-bold">
              Customer Favorites
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Cached on the server via <code>&apos;use cache&apos;</code> and invalidated on-demand via <code>updateTag(&apos;catalog&apos;)</code>.
            </p>
          </div>

          <form
            action={revalidateCatalogAction}
            className="flex items-center gap-3 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2 rounded-xl"
          >
            <span className="text-slate-500">
              Cached at: <strong className="font-mono text-slate-800 dark:text-slate-200">{cachedAt}</strong>
            </span>
            <button
              type="submit"
              className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Revalidate Cache
            </button>
          </form>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
