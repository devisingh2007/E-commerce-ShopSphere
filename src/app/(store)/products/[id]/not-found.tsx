import Link from "next/link";
import { ArrowLeft, PackageX } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="store-card mx-auto max-w-lg p-10 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200">
        <PackageX className="h-7 w-7" />
      </div>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900">
        Product Not Found
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Sorry, the product you are looking for does not exist or may have been
        removed.
      </p>
      <Link
        href="/products"
        className="btn-primary mt-6 inline-flex items-center gap-2 text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Link>
    </div>
  );
}
