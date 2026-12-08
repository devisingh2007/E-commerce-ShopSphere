import Link from "next/link";
import { ChevronRight, PackageSearch, Tag } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { listProducts } from "@/lib/services/product.service";

export const revalidate = 60;

function safeDecodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

export default async function SubcategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string; subcategory: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ category, subcategory }, query] = await Promise.all([
    params,
    searchParams,
  ]);
  const decodedCategory = safeDecodeSegment(category);
  const decodedSubcategory = safeDecodeSegment(subcategory);
  const requestedPage = Math.max(1, Number(query.page) || 1);

  const data = await listProducts({
    category: decodedCategory,
    subCategory: decodedSubcategory,
    page: requestedPage,
    limit: 24,
  });

  const categoryPath = `/categories/${encodeURIComponent(decodedCategory)}`;
  const basePath = `${categoryPath}/${encodeURIComponent(decodedSubcategory)}`;

  return (
    <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="page-banner relative mb-8 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/10 blur-2xl"
        />
        <div className="relative">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-500 shadow-2xs"
          >
            <Link
              href="/categories"
              className="text-blue-600 transition hover:text-blue-700 hover:underline"
            >
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link
              href={categoryPath}
              className="capitalize text-blue-600 transition hover:text-blue-700 hover:underline"
            >
              {decodedCategory}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-semibold capitalize text-slate-800">
              {decodedSubcategory}
            </span>
          </nav>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold capitalize tracking-tight text-slate-900 sm:text-4xl">
                {decodedCategory} &bull; {decodedSubcategory}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {data.products.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">{data.total}</span>{" "}
                matching products (Page {data.page} of {data.totalPages})
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Tag className="h-3.5 w-3.5" />
              Filtered Collection
            </span>
          </div>
        </div>
      </div>

      {data.products.length === 0 ? (
        <div className="store-card mx-auto max-w-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <PackageSearch className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            No products in this subcategory
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            No products found in this subcategory right now.
          </p>
          <Link
            href={categoryPath}
            className="btn-primary mt-5 inline-flex text-sm capitalize"
          >
            Back to {decodedCategory}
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
