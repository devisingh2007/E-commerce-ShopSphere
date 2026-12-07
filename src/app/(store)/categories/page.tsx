import Link from "next/link";
import { ArrowRight, FolderTree, Layers, Sparkles } from "lucide-react";
import { getCategoriesSummary } from "@/lib/services/product.service";

export const revalidate = 60;

export default async function CategoriesPage() {
  const categories = await getCategoriesSummary();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="page-banner relative mb-10 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-blue-500/15 to-indigo-500/10 blur-2xl"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <FolderTree className="h-3.5 w-3.5" />
              Browse Departments
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Product Categories
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Choose any category or subcategory to explore matching products across our curated catalog.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs backdrop-blur-xs sm:self-auto">
            <Layers className="h-4 w-4 text-blue-600" />
            <span>
              <strong className="font-bold text-slate-900">{categories.length}</strong>{" "}
              Active Departments
            </span>
          </div>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="store-card mx-auto max-w-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <FolderTree className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            No categories available yet
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Browse all products directly while categories are being populated.
          </p>
          <Link href="/products" className="btn-primary mt-5 inline-flex text-sm">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="store-card group relative flex flex-col justify-between overflow-hidden p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 ring-1 ring-inset ring-blue-200/70 transition-colors group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <Link
                      href={`/categories/${encodeURIComponent(
                        cat.name.toLowerCase()
                      )}`}
                      className="text-lg font-bold capitalize tracking-tight text-slate-900 transition-colors hover:text-blue-600"
                    >
                      {cat.name}
                    </Link>
                  </div>
                  <span className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                    {cat.count} items
                  </span>
                </div>

                {cat.subcategories.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cat.subcategories.slice(0, 6).map((sub) => (
                      <Link
                        key={sub}
                        href={`/categories/${encodeURIComponent(
                          cat.name.toLowerCase()
                        )}/${encodeURIComponent(sub.toLowerCase())}`}
                        className="rounded-lg border border-slate-200 bg-slate-50/90 px-2.5 py-1 text-xs font-medium capitalize text-slate-700 transition-all hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                      >
                        {sub}
                      </Link>
                    ))}
                    {cat.subcategories.length > 6 && (
                      <span className="inline-flex items-center px-1.5 py-1 text-xs font-medium text-slate-400">
                        +{cat.subcategories.length - 6} more
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="mt-4 text-xs text-slate-500">
                    Explore all items available in {cat.name}.
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3">
                <Link
                  href={`/categories/${encodeURIComponent(
                    cat.name.toLowerCase()
                  )}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700"
                >
                  Explore {cat.name}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
