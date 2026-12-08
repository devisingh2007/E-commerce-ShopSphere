export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div className="store-card p-6">
        <div className="h-5 w-28 animate-pulse rounded-full bg-slate-100" />
        <div className="mt-3 h-8 w-56 animate-pulse rounded-lg bg-slate-200/80" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="h-28 animate-pulse rounded-2xl bg-slate-200/75" />
        <div className="h-28 animate-pulse rounded-2xl bg-slate-200/75" />
        <div className="h-28 animate-pulse rounded-2xl bg-slate-200/75" />
        <div className="h-28 animate-pulse rounded-2xl bg-slate-200/75" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-56 animate-pulse rounded-2xl bg-slate-200/75" />
        <div className="h-56 animate-pulse rounded-2xl bg-slate-200/75" />
      </div>
    </div>
  );
}
