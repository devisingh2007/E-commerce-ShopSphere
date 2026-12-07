export default function ProductsLoading() {
  return (
    <div className="space-y-6">
      <div className="store-card p-6">
        <div className="h-8 w-52 animate-pulse rounded-lg bg-slate-200/80" />
        <div className="mt-2 h-4 w-80 max-w-full animate-pulse rounded bg-slate-100" />
      </div>

      <div className="store-card p-4">
        <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="store-card overflow-hidden p-4">
            <div className="h-48 w-full animate-pulse rounded-xl bg-slate-200/75" />
            <div className="mt-4 flex items-center justify-between">
              <div className="h-4 w-20 animate-pulse rounded-full bg-slate-100" />
              <div className="h-4 w-12 animate-pulse rounded bg-slate-100" />
            </div>
            <div className="mt-3 h-5 w-3/4 animate-pulse rounded bg-slate-200/80" />
            <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-slate-100" />
            <div className="mt-5 h-10 w-full animate-pulse rounded-xl bg-slate-200/75" />
          </div>
        ))}
      </div>
    </div>
  );
}
