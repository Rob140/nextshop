import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "./ProductGallery";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import {
  formatSlugLabel,
  formatUSD,
  getDepartmentForCategory,
  getProductById,
} from "@/lib/dummyjson";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getProductById(id);

  if (!data?.product) {
    return { title: "Product Not Found" };
  }

  return {
    title: data.product.title,
    description: data.product.description,
    openGraph: {
      title: data.product.title,
      description: data.product.description,
      images: [data.product.thumbnail],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const data = await getProductById(id);

  if (!data?.product) {
    notFound();
  }

  const { product, related, cachedAt } = data;
  const dept = getDepartmentForCategory(product.category);
  const categoryHref = dept
    ? `/shop/${dept.slug}/${product.category}`
    : "/shop";

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-14">
      {/* Breadcrumbs connecting back into [[...slug]] */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:underline">Shop</Link>
        {dept && (
          <>
            <span>/</span>
            <Link href={`/shop/${dept.slug}`} className="hover:underline">
              {dept.name}
            </Link>
          </>
        )}
        <span>/</span>
        <Link href={categoryHref} className="hover:underline">
          {formatSlugLabel(product.category)}
        </Link>
        <span>/</span>
        <span aria-current="page" className="font-semibold text-slate-900 dark:text-white">
          {product.title}
        </span>
      </nav>

      {/* Main Product Grid */}
      <section className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-6">
          <ProductGallery
            title={product.title}
            thumbnail={product.thumbnail}
            images={product.images}
          />
        </div>

        <div className="md:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {product.brand && (
                <span className="px-2.5 py-1 rounded-full font-semibold bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {product.brand}
                </span>
              )}
              <span className="font-mono text-amber-600 dark:text-amber-400 font-semibold">
                ★ {Number(product.rating || 0).toFixed(1)}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500">SKU: {product.sku || `NS-${product.id}`}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {product.title}
            </h1>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold font-mono">
              {formatUSD(product.price)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-rose-600 text-white">
                Save {Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {product.description}
          </p>

          <div className="max-w-xs">
            <AddToCartButton product={product} fullWidth />
          </div>

          {/* Product Details Definition List */}
          <dl className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <dt className="text-slate-500">Availability</dt>
              <dd className="font-semibold mt-0.5">
                {product.availabilityStatus || `${product.stock} in stock`}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <dt className="text-slate-500">Shipping</dt>
              <dd className="font-semibold mt-0.5">
                {product.shippingInformation || "Ships within 2 business days"}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <dt className="text-slate-500">Warranty</dt>
              <dd className="font-semibold mt-0.5">
                {product.warrantyInformation || "1-year standard coverage"}
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <dt className="text-slate-500">Return Policy</dt>
              <dd className="font-semibold mt-0.5">
                {product.returnPolicy || "30-day easy returns"}
              </dd>
            </div>
          </dl>

          <p className="text-[11px] font-mono text-slate-400">
            Server cached snapshot: {cachedAt}
          </p>
        </div>
      </section>

      {/* Customer Reviews */}
      {Array.isArray(product.reviews) && product.reviews.length > 0 && (
        <section aria-labelledby="reviews-heading" className="space-y-4">
          <h2 id="reviews-heading" className="text-xl font-bold">
            Verified Customer Reviews ({product.reviews.length})
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {product.reviews.map((rev, idx) => (
              <article
                key={`${rev.reviewerEmail}-${idx}`}
                className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{rev.reviewerName}</span>
                  <span className="font-mono text-amber-600 dark:text-amber-400">
                    ★ {rev.rating}/5
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {rev.comment}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="space-y-4">
          <h2 id="related-heading" className="text-xl font-bold">
            More in {formatSlugLabel(product.category)}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
