import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Package, ShoppingBag } from "lucide-react";
import { auth } from "@/auth";
import { listOrdersForUser } from "@/lib/services/order.service";
import { getOrderStatusBadgeClass } from "@/lib/status-badge";

export const dynamic = "force-dynamic";

export default async function MyOrdersPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard/orders");
  }

  const orders = await listOrdersForUser(session.user.id);

  return (
    <div className="store-card p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              My Orders
            </h1>
            <p className="mt-0.5 text-sm text-slate-600">
              Only orders belonging to your account are shown here.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
          {orders.length} order{orders.length === 1 ? "" : "s"}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-10 text-center text-sm text-slate-600">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-2xs">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <p>You have not placed any orders yet.</p>
          <Link href="/products" className="btn-primary mt-4 inline-flex text-xs">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Order #</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {orders.map((order) => (
                <tr key={order.id} className="transition hover:bg-slate-50/80">
                  <td className="px-4 py-3.5 font-bold text-slate-900">
                    {order.orderNumber}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {order.items.length} item{order.items.length === 1 ? "" : "s"}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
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
                      href={`/dashboard/orders/${order.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                    >
                      View
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
