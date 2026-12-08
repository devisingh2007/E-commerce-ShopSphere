import { Suspense } from "react";
import Link from "next/link";
import ProductFilterBar from "@/components/ProductFilterBar";
import { listProducts } from "@/lib/services/product.service";

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
    category?: string;
    subCategory?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}

function parseOptionalPrice(raw?: string): number | undefined {
  if (!raw || raw.trim() === "") return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div>
      <div className="page-banner mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
          Catalog
        </span>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-900">
          Product Catalog
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Browse, search, and filter products across our entire store.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="store-card p-8 text-center text-sm text-slate-500">
            Loading catalog...
          </div>
        }
      >
        <ProductCatalogContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ProductCatalogContent({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || "";
  const page = Math.max(1, Number(params.page) || 1);
  const sort = params.sort || "default";
  const category = params.category || "";
  const subCategory = params.subCategory || "";
  const brand = params.brand || "";
  const minPrice = parseOptionalPrice(params.minPrice);
  const maxPrice = parseOptionalPrice(params.maxPrice);

  const result = await listProducts({
    search: search || undefined,
    page,
    sort: sort !== "default" ? sort : undefined,
    category: category || undefined,
    subCategory: subCategory || undefined,
    brand: brand || undefined,
    minPrice,
    maxPrice,
    limit: 12,
  });

  function buildPageHref(nextPage: number) {
    const sp = new URLSearchParams();
    if (search) sp.set("search", search);
    if (category) sp.set("category", category);
    if (subCategory) sp.set("subCategory", subCategory);
    if (brand) sp.set("brand", brand);
    if (minPrice !== undefined) sp.set("minPrice", String(minPrice));
    if (maxPrice !== undefined) sp.set("maxPrice", String(maxPrice));
    if (sort !== "default") sp.set("sort", sort);
    sp.set("page", String(nextPage));
    return `/products?${sp.toString()}`;
  }

  const hasActiveFilters = Boolean(
    search ||
      category ||
      subCategory ||
      brand ||
      minPrice !== undefined ||
      maxPrice !== undefined ||
      sort !== "default"
  );

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-slate-200/80 px-3 py-1 font-medium text-slate-700">
          Query: <strong>{search || "All Products"}</strong>
        </span>
        <span className="rounded-full bg-slate-200/80 px-3 py-1 font-medium text-slate-700">
          Page: <strong>{result.page} / {result.totalPages}</strong>
        </span>
        <span className="rounded-full bg-slate-200/80 px-3 py-1 font-medium text-slate-700">
          Sort: <strong>{sort}</strong>
        </span>
        <span className="rounded-full bg-blue-50 px-3 py-1 font-bold text-blue-700 ring-1 ring-blue-600/15">
          {result.total} matches
        </span>
        {category && (
          <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 ring-1 ring-indigo-600/15">
            Category: {category}
          </span>
        )}
        {subCategory && (
          <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 ring-1 ring-indigo-600/15">
            Subcategory: {subCategory}
          </span>
        )}
        {brand && (
          <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
            Brand: {brand}
          </span>
        )}
        {minPrice !== undefined && (
          <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-800 ring-1 ring-amber-600/15">
            Min: ${minPrice.toLocaleString()}
          </span>
        )}
        {maxPrice !== undefined && (
          <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-800 ring-1 ring-amber-600/15">
            Max: ${maxPrice.toLocaleString()}
          </span>
        )}
      </div>

      <form
        method="GET"
        action="/products"
        className="store-card mb-6 flex flex-wrap gap-3 p-4"
      >
        {category && <input type="hidden" name="category" value={category} />}
        {subCategory && (
          <input type="hidden" name="subCategory" value={subCategory} />
        )}
        {brand && <input type="hidden" name="brand" value={brand} />}
        {minPrice !== undefined && (
          <input type="hidden" name="minPrice" value={String(minPrice)} />
        )}
        {maxPrice !== undefined && (
          <input type="hidden" name="maxPrice" value={String(maxPrice)} />
        )}
        <input
          type="text"
          name="search"
          defaultValue={search}
          placeholder="Search all products, brands..."
          className="input-field min-w-[200px] flex-1 py-2"
        />
        <select
          name="sort"
          defaultValue={sort}
          className="input-field w-auto py-2"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="name">Name (A–Z)</option>
        </select>
        <button type="submit" className="btn-primary py-2">
          Search Server
        </button>
        {hasActiveFilters && (
          <Link href="/products" className="btn-secondary py-2">
            Reset
          </Link>
        )}
      </form>

      <ProductFilterBar initialProducts={result.products} />

      {result.totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          {result.page > 1 && (
            <Link
              href={buildPageHref(result.page - 1)}
              className="btn-secondary py-2 px-4"
            >
              &larr; Previous
            </Link>
          )}
          <span className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-2xs">
            Page {result.page} of {result.totalPages}
          </span>
          {result.page < result.totalPages && (
            <Link
              href={buildPageHref(result.page + 1)}
              className="btn-secondary py-2 px-4"
            >
              Next &rarr;
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
