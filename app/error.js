"use client";

export default function GlobalRouteError({ error, reset }) {
  return (
    <main className="max-w-lg mx-auto px-4 py-20">
      <div
        role="alert"
        className="border border-rose-200 dark:border-rose-900 bg-white dark:bg-slate-900 rounded-2xl p-8 text-center space-y-4"
      >
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
          Unexpected Error
        </span>
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {error?.message || "We hit an unexpected issue while loading the storefront."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="min-h-11 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
        >
          Retry
        </button>
      </div>
    </main>
  );
}
