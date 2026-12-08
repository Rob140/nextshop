import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="max-w-lg mx-auto px-4 py-20">
      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
          Product 404
        </span>
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          We couldn&apos;t find a DummyJSON product with that ID. It may be discontinued or the link may have a typo.
        </p>
        <Link
          href="/shop"
          className="min-h-11 inline-flex items-center px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
        >
          ← Back to Catalog
        </Link>
      </div>
    </main>
  );
}
