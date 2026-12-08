import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Mail, Package, ShieldCheck, ShoppingBag } from "lucide-react";
import { auth } from "@/auth";
import { listOrdersForUser } from "@/lib/services/order.service";
import { getOrderStatusBadgeClass } from "@/lib/status-badge";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const user = session.user;
  const orders = await listOrdersForUser(user.id);

  return (
    <div className="space-y-6">
      <div className="page-banner relative overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-2xl"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            Customer Hub
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Welcome, {user.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Your protected customer dashboard.
          </p>

          <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
            <div className="store-card flex items-start gap-3 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-500">
                  Email
                </span>
                <span className="mt-0.5 block truncate font-semibold text-slate-900">
                  {user.email}
                </span>
              </div>
            </div>

            <div className="store-card flex items-start gap-3 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Account Role
                </span>
                <span className="mt-0.5 block font-bold text-blue-700">
                  {user.role}
                </span>
              </div>
            </div>

            <div className="store-card flex items-start gap-3 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-500">
                  Your Orders
                </span>
                <span className="mt-0.5 block text-2xl font-extrabold tracking-tight text-slate-900">
                  {orders.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="store-card p-6">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Recent Orders
            </h2>
          </div>
          <Link
            href="/dashboard/orders"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/80 p-8 text-center">
            <p className="text-sm text-slate-600">You have no orders yet.</p>
            <Link
              href="/products"
              className="btn-primary mt-4 inline-flex text-xs"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 text-sm">
            {orders.slice(0, 5).map((order) => (
              <li
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg px-2 py-3.5 transition hover:bg-slate-50/80"
              >
                <div>
                  <Link
                    href={`/dashboard/orders/${order.id}`}
                    className="font-bold text-blue-600 transition hover:text-blue-700 hover:underline"
                  >
                    {order.orderNumber}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {order.items.length} item(s) &bull;{" "}
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : ""}
                  </p>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-slate-900">
                    ${order.total.toLocaleString()}
                  </span>
                  <span
                    className={`mt-1 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getOrderStatusBadgeClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
