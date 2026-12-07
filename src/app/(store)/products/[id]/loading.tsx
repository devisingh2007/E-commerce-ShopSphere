export default function ProductDetailLoading() {
  return (
    <div className="store-card p-6 sm:p-8">
      <div className="mb-6 h-9 w-40 animate-pulse rounded-xl bg-slate-200/80" />
      <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
        <div className="h-80 w-full animate-pulse rounded-2xl bg-slate-200/80 sm:h-96" />
        <div className="flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="h-6 w-28 animate-pulse rounded-full bg-slate-100" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-slate-100" />
            </div>
            <div className="h-9 w-4/5 animate-pulse rounded-lg bg-slate-200/80" />
            <div className="h-8 w-28 animate-pulse rounded-lg bg-slate-200/80" />
            <div className="space-y-2 pt-2">
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="space-y-3 pt-4">
            <div className="h-12 w-full animate-pulse rounded-xl bg-slate-200/80" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
