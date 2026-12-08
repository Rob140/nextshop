export default function ProductDetailLoading() {
  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10 animate-pulse"
      aria-busy="true"
      aria-label="Loading product details"
    >
      <div className="h-4 w-56 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-square rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-4">
          <div className="h-6 w-32 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-20 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-12 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}
