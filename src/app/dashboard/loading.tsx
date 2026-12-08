export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="store-card p-6 sm:p-8">
        <div className="h-5 w-28 animate-pulse rounded-full bg-slate-100" />
        <div className="mt-3 h-8 w-56 animate-pulse rounded-lg bg-slate-200/80" />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      </div>

      <div className="store-card p-6">
        <div className="h-6 w-36 animate-pulse rounded bg-slate-200/80" />
        <div className="mt-4 space-y-3">
          <div className="h-14 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-14 animate-pulse rounded-xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
