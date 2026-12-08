import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <main className="max-w-lg mx-auto px-4 py-20">
      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
          404 Not Found
        </span>
        <h1 className="text-2xl font-extrabold">We couldn&apos;t find that page</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The department, category, or page URL you entered doesn&apos;t match our storefront.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/shop"
            className="min-h-11 inline-flex items-center px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            Browse All Products
          </Link>
          <Link
            href="/"
            className="min-h-11 inline-flex items-center px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
