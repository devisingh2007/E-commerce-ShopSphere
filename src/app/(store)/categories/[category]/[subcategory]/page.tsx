import Link from "next/link";
import { ChevronRight, PackageSearch, Tag } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { listProducts } from "@/lib/services/product.service";

export const revalidate = 60;

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category, subcategory } = await params;
  const decodedCategory = decodeURIComponent(category);
  const decodedSubcategory = decodeURIComponent(subcategory);

  const { products, total } = await listProducts({
    category: decodedCategory,
    subCategory: decodedSubcategory,
    limit: 24,
  });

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
              href={`/categories/${encodeURIComponent(decodedCategory)}`}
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
                <span className="font-semibold text-slate-900">{total}</span>{" "}
                matching products found
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Tag className="h-3.5 w-3.5" />
              Filtered Collection
            </span>
          </div>
        </div>
      </div>

      {products.length === 0 ? (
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
            href={`/categories/${encodeURIComponent(decodedCategory)}`}
            className="btn-primary mt-5 inline-flex text-sm capitalize"
          >
            Back to {decodedCategory}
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
