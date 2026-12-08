import Link from "next/link";
import { ChevronRight, PackageSearch, Store } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { listProducts } from "@/lib/services/product.service";

function safeDecodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

export default async function StoreOptionalCatchAllPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const decodedSegments = (slug ?? []).map(safeDecodeSegment);
  const hasSegments = decodedSegments.length > 0;
  const category = decodedSegments[0];
  const subCategory = decodedSegments[1];

  const { products } = await listProducts({
    category,
    subCategory,
    limit: 12,
  });

  return (
    <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="page-banner relative mb-8 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/10 blur-2xl"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
            <Store className="h-3.5 w-3.5" />
            Department Storefront
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Store Hub
          </h1>
          {hasSegments ? (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-700">
              <span className="font-medium text-slate-500">Sub-sections:</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {decodedSegments.map((segment, index) => (
                  <span
                    key={`${segment}-${index}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {index > 0 && (
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    )}
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-semibold capitalize text-blue-700">
                      {segment}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Welcome to Root Store! Browse featured items across all departments.
            </p>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="store-card mx-auto max-w-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <PackageSearch className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            No matching items found
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Try exploring our complete catalog for available inventory.
          </p>
          <Link href="/products" className="btn-primary mt-5 inline-flex text-sm">
            View Full Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
