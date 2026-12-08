import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";
import {
  formatSlugLabel,
  formatUSD,
  getDepartmentForCategory,
} from "@/lib/dummyjson";

export default function ProductCard({ product, priority = false }) {
  const dept = getDepartmentForCategory(product.category);
  const categoryHref = dept
    ? `/shop/${dept.slug}/${product.category}`
    : "/shop";

  return (
    <article className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-4 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
      <div className="space-y-3">
        <Link
          href={`/products/${product.id}`}
          className="block relative aspect-square rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-hidden"
        >
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={priority}
            className="object-contain p-4"
          />
          {product.discountPercentage >= 10 && (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-rose-600 text-white">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </Link>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <Link href={categoryHref} className="hover:underline font-medium">
              {formatSlugLabel(product.category)}
            </Link>
            <span className="font-mono">★ {Number(product.rating || 0).toFixed(1)}</span>
          </div>

          <h3 className="font-bold text-base leading-snug line-clamp-2">
            <Link href={`/products/${product.id}`} className="hover:text-blue-600 dark:hover:text-blue-400">
              {product.title}
            </Link>
          </h3>
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-baseline justify-between">
          <span className="text-lg font-extrabold font-mono">
            {formatUSD(product.price)}
          </span>
          <span className="text-xs text-slate-500">
            {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
          </span>
        </div>

        {/* Client Leaf Component using useReducer via CartContext */}
        <AddToCartButton product={product} fullWidth />
      </div>
    </article>
  );
}
