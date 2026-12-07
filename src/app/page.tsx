import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Sparkles, Truck } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import {
  getCategoriesSummary,
  getFeaturedProducts,
} from "@/lib/services/product.service";

export const revalidate = 60;

export default async function HomePage() {
  const storeName = process.env.STORE_NAME || "ShopSphere";
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(6),
    getCategoriesSummary(),
  ]);
  const topCategories = categories.slice(0, 6);

  return (
    <div className="bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="hero-surface border-b border-slate-200/80 py-16 sm:py-20">
        <div className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-indigo-400/15 blur-3xl" />

        <div className="container relative mx-auto flex flex-col items-center px-4 text-center">
          <div className="mb-5 rounded-3xl border border-slate-200/80 bg-white/90 p-2.5 shadow-lg shadow-blue-500/10 backdrop-blur-md">
            <Image
              src="/images/logo.png"
              alt={`${storeName} Logo`}
              width={84}
              height={84}
              priority
              className="rounded-2xl object-contain"
            />
          </div>

          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-white/80 px-4 py-1.5 text-xs font-bold text-blue-700 shadow-xs backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Welcome to {storeName}
          </span>

          <h1 className="max-w-3xl bg-gradient-to-r from-slate-950 via-blue-900 to-indigo-900 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
            Discover Quality Products Every Day
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Explore curated electronics, fashion, home essentials, and lifestyle
            gear with fast filtering and secure role-based accounts.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/products" className="btn-primary px-6 py-3 text-base">
              Shop Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/categories"
              className="btn-secondary px-6 py-3 text-base"
            >
              Browse Categories
            </Link>
          </div>

          {/* Store Highlights */}
          <div className="mt-14 grid w-full max-w-4xl gap-4 text-left sm:grid-cols-3">
            <div className="store-card flex items-start gap-3.5 bg-white/90 p-5 backdrop-blur-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  6,800+ Products
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Real catalog indexed and served from MongoDB.
                </p>
              </div>
            </div>
            <div className="store-card flex items-start gap-3.5 bg-white/90 p-5 backdrop-blur-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  35+ Categories
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Nested category pages and instant client filters.
                </p>
              </div>
            </div>
            <div className="store-card flex items-start gap-3.5 bg-white/90 p-5 backdrop-blur-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Secure Accounts
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Protected dashboards and admin product controls.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="container mx-auto px-4 py-14">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Departments
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Popular Categories
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {topCategories.map((category) => (
            <Link
              key={category.name}
              href={`/categories/${encodeURIComponent(
                category.name.toLowerCase()
              )}`}
              className="store-card group p-5 text-center hover:-translate-y-1 hover:border-blue-400"
            >
              <h3 className="font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                {category.name}
              </h3>
              <span className="mt-2 inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {category.count} items
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 pb-16">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Trending
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Featured Products
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
          >
            See All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-4 pb-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 text-white shadow-xl shadow-blue-600/15 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Ready to explore the full catalog?
              </h2>
              <p className="mt-2 text-sm text-blue-100 sm:text-base">
                Filter by category, brand, or price range and manage orders
                from your dashboard.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 shadow-md transition hover:bg-blue-50"
            >
              Start Shopping
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
