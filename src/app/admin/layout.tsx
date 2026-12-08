import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  LayoutDashboard,
  Package,
  PlusCircle,
  ShieldAlert,
  ShoppingBag,
} from "lucide-react";
import { auth } from "@/auth";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/admin");
  }

  if (session.user.role !== "ADMIN") {
    return (
      <div className="container mx-auto max-w-lg px-4 py-16 text-center">
        <div className="store-card border-red-200 bg-gradient-to-b from-red-50/60 to-white p-8 shadow-sm sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 ring-1 ring-inset ring-red-200">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <span className="mt-4 inline-block rounded-full border border-red-200 bg-red-100 px-3 py-1 text-xs font-bold tracking-wider text-red-700">
            403 &bull; ACCESS DENIED
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
            Admin Access Required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            You are signed in as <strong>{session.user.email}</strong> (role:{" "}
            <strong>{session.user.role}</strong>). Only users with the{" "}
            <strong>ADMIN</strong> role can access the admin panel.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard" className="btn-primary text-sm">
              Go to Dashboard
            </Link>
            <Link href="/" className="btn-secondary text-sm">
              Back to Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[84vh] bg-slate-100/80">
      <div className="border-b border-indigo-900/40 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white shadow-sm">
        <div className="container mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-gradient-to-r from-amber-400 to-amber-300 px-2.5 py-0.5 text-xs font-extrabold tracking-wider text-slate-950 shadow-2xs">
              ADMIN
            </span>
            <span className="font-bold tracking-tight text-white">
              ShopSphere Management Panel
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs sm:gap-4">
            <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300 sm:inline">
              {session.user.email}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Storefront
            </Link>
            <LogoutButton className="py-1.5 text-xs" />
          </div>
        </div>
      </div>

      <div className="container mx-auto flex max-w-7xl flex-col gap-7 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <aside className="store-card w-full shrink-0 p-4 md:sticky md:top-24 md:h-fit md:w-64">
          <h2 className="mb-3 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Admin Menu
          </h2>
          <nav className="space-y-1 text-sm">
            <Link
              href="/admin"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              <LayoutDashboard className="h-4 w-4 text-slate-400" />
              Dashboard
            </Link>
            <Link
              href="/admin/products"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              <Package className="h-4 w-4 text-slate-400" />
              Products
            </Link>
            <Link
              href="/admin/products/new"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              <PlusCircle className="h-4 w-4 text-slate-400" />
              Add Product
            </Link>
            <Link
              href="/admin/orders"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              <ShoppingBag className="h-4 w-4 text-slate-400" />
              Orders
            </Link>
          </nav>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
