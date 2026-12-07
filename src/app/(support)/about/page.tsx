import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Sparkles, Store } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="page-banner relative overflow-hidden p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-gradient-to-br from-blue-500/15 to-indigo-500/15 blur-2xl"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            About Us
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            About ShopSphere
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            ShopSphere is a modern Next.js e-commerce storefront built to
            showcase electronics, apparel, home essentials, and accessories in a
            clean, easy-to-browse catalog.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="store-card group p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-lg">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-200/70 transition-colors group-hover:bg-blue-600 group-hover:text-white">
            <Store className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Curated Catalog
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Browse thousands of products organized across clear categories and
            brands.
          </p>
        </div>

        <div className="store-card group p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300/80 hover:shadow-lg">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-200/70 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Fast Navigation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Built with Next.js App Router, Server Components, and MongoDB.
          </p>
        </div>

        <div className="store-card group p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300/80 hover:shadow-lg">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-200/70 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Role-Based Security
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Protected user dashboards, order ownership, and admin management.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="/products"
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          Browse Products
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/categories" className="btn-secondary text-sm">
          Explore Categories
        </Link>
      </div>
    </div>
  );
}
