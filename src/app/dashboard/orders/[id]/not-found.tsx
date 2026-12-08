import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function OrderNotFound() {
  return (
    <div className="store-card mx-auto max-w-lg p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-200">
        <ShieldAlert className="h-7 w-7" />
      </div>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
        Order Not Found
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        This order does not exist or you do not have permission to view it.
      </p>
      <Link
        href="/dashboard/orders"
        className="btn-primary mt-6 inline-flex items-center gap-2 text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Orders
      </Link>
    </div>
  );
}
