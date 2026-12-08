import Link from "next/link";
import { ArrowLeft, PackageSearch, Tag } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import {
  listCategorySubcategories,
  listProducts,
} from "@/lib/services/product.service";

export const revalidate = 60;

function safeDecodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

export default async function CategoryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ category }, query] = await Promise.all([params, searchParams]);
  const decodedCategory = safeDecodeSegment(category);
  const requestedPage = Math.max(1, Number(query.page) || 1);

  const [data, subcategories] = await Promise.all([
    listProducts({
      category: decodedCategory,
      page: requestedPage,
      limit: 24,
    }),
    listCategorySubcategories(decodedCategory),
  ]);

  const basePath = `/categories/${encodeURIComponent(decodedCategory)}`;

  return (
    <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="page-banner relative mb-8 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-2xl"
        />
        <div className="relative">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-blue-300 hover:text-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Categories
          </Link>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold capitalize tracking-tight text-slate-900 sm:text-4xl">
                {decodedCategory}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {data.products.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">{data.total}</span>{" "}
                products (Page {data.page} of {data.totalPages})
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <Tag className="h-3.5 w-3.5" />
              {data.total} total listings
            </span>
          </div>

          {subcategories.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-4">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Subcategories:
              </span>
              {subcategories.map((sub) => (
                <Link
                  key={sub}
                  href={`${basePath}/${encodeURIComponent(sub)}`}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold capitalize text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                >
                  {sub}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {data.products.length === 0 ? (
        <div className="store-card mx-auto max-w-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <PackageSearch className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            No products found
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            No products found in this category right now.
          </p>
          <Link href="/products" className="btn-primary mt-5 inline-flex text-sm">
            Browse All Products
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {data.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              {data.page > 1 && (
                <Link
                  href={`${basePath}?page=${data.page - 1}`}
                  className="btn-secondary px-4 py-2 text-sm"
                >
                  &larr; Previous
                </Link>
              )}
              <span className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-2xs">
                Page {data.page} of {data.totalPages}
              </span>
              {data.page < data.totalPages && (
                <Link
                  href={`${basePath}?page=${data.page + 1}`}
                  className="btn-secondary px-4 py-2 text-sm"
                >
                  Next &rarr;
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
