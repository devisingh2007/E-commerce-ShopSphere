import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, PackageCheck } from "lucide-react";
import { auth } from "@/auth";
import { getOrderById } from "@/lib/services/order.service";
import { getOrderStatusBadgeClass } from "@/lib/status-badge";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard/orders");
  }

  const user = session.user;
  const { id } = await params;

  const order = await getOrderById(id);

  if (!order || (user.role !== "ADMIN" && order.userId !== user.id)) {
    notFound();
  }

  return (
    <div className="store-card p-6 sm:p-8">
      <Link
        href="/dashboard/orders"
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to My Orders
      </Link>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 text-blue-600">
            <PackageCheck className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Order Receipt
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Order {order.orderNumber}
          </h1>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar className="h-3.5 w-3.5" />
            Placed on{" "}
            {order.createdAt
              ? new Date(order.createdAt).toLocaleString()
              : "N/A"}
          </p>
        </div>
        <span
          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${getOrderStatusBadgeClass(
            order.status
          )}`}
        >
          {order.status}
        </span>
      </div>

      <div className="mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Ordered Items ({order.items.length})
        </h2>
        <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-white px-4 text-sm">
          {order.items.map((item, idx) => (
            <li key={idx} className="flex items-center justify-between py-3.5">
              <span className="font-medium text-slate-800">
                {item.name}
                {item.variantName && (
                  <span className="ml-1.5 text-xs font-normal text-slate-500">
                    ({item.variantName})
                  </span>
                )}{" "}
                <span className="ml-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                  &times; {item.quantity}
                </span>
              </span>
              <span className="font-bold text-slate-900">
                ${(item.price * item.quantity).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 text-sm sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5 text-slate-600">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <p>
            <strong className="font-semibold text-slate-900">
              Shipping Address:
            </strong>{" "}
            {order.shippingAddress}
          </p>
        </div>
        <div className="shrink-0 sm:text-right">
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Paid
          </span>
          <p className="text-2xl font-extrabold tracking-tight text-slate-900">
            ${order.total.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
