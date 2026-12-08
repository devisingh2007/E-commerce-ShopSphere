import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { auth } from "@/auth";
import { listAllOrders } from "@/lib/services/order.service";
import { getOrderStatusBadgeClass } from "@/lib/status-badge";

export const dynamic = "force-dynamic";

const STATUS_TABS = [
  "ALL",
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin/orders");
  if (session.user.role !== "ADMIN") return null;

  const params = await searchParams;
  const activeStatus = params.status || "ALL";
  const orders = await listAllOrders(activeStatus);

  return (
    <div className="space-y-5">
      <div className="page-banner p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Manage Orders
              </h1>
              <p className="mt-0.5 text-sm text-slate-600">
                View all customer orders and manage order statuses.
              </p>
            </div>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-2xs">
            {orders.length} order{orders.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/70 pt-4">
          {STATUS_TABS.map((status) => (
            <Link
              key={status}
              href={
                status === "ALL"
                  ? "/admin/orders"
                  : `/admin/orders?status=${status}`
              }
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeStatus === status
                  ? "bg-slate-900 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              {status}
            </Link>
          ))}
        </div>
      </div>

      <div className="store-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3.5">Order #</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Items</th>
                <th className="px-4 py-3.5">Total</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-slate-500"
                  >
                    No orders found for status {activeStatus}.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-4 py-3.5 font-bold text-slate-900">
                      {order.orderNumber}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      <div className="font-medium text-slate-800">
                        {order.userName || "Customer"}
                      </div>
                      <div className="text-xs text-slate-400">
                        {order.userEmail}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {order.items.length}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-slate-900">
                      ${order.total.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getOrderStatusBadgeClass(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                      >
                        Manage
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
