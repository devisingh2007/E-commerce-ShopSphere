"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="store-card mx-auto max-w-xl border-red-200 bg-gradient-to-b from-red-50/80 to-white p-8 text-center shadow-sm sm:p-10">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 ring-1 ring-inset ring-red-200">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h2 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900">
        Something went wrong loading products
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-red-700">
        {error.message || "We could not load the product catalog right now."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-red-700"
        >
          <RotateCcw className="h-4 w-4" />
          Try Again
        </button>
        <Link href="/" className="btn-secondary text-sm">
          Go Home
        </Link>
      </div>
    </div>
  );
}
