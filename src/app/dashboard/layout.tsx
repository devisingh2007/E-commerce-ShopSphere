import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, Package, Shield, User } from "lucide-react";
import { auth } from "@/auth";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const initial = (session.user.name || "U").charAt(0).toUpperCase();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="store-card w-full shrink-0 overflow-hidden md:sticky md:top-24 md:h-fit md:w-72">
          <div className="bg-gradient-to-br from-slate-900 to-blue-950 p-5 text-white">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 text-base font-extrabold text-white shadow-sm ring-2 ring-white/20">
                {initial}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  {session.user.name}
                </p>
                <p className="truncate text-xs text-slate-300">
                  {session.user.email}
                </p>
                <span className="mt-1.5 inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-100">
                  {session.user.role}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Account Menu
            </p>
            <nav className="space-y-1 text-sm">
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                <LayoutDashboard className="h-4 w-4 text-slate-400" />
                Overview
              </Link>
              <Link
                href="/dashboard/orders"
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                <Package className="h-4 w-4 text-slate-400" />
                My Orders
              </Link>
              <Link
                href="/account"
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                <User className="h-4 w-4 text-slate-400" />
                Account Profile
              </Link>
              {session.user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="mt-2 flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2.5 font-semibold text-amber-900 transition hover:bg-amber-100"
                >
                  <Shield className="h-4 w-4 text-amber-600" />
                  Admin Panel
                </Link>
              )}
            </nav>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <LogoutButton className="w-full" />
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">{children}</section>
      </div>
    </div>
  );
}
