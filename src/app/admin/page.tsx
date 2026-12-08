import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Package,
  Plus,
  ShoppingBag,
  Users,
} from "lucide-react";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { listAllOrders } from "@/lib/services/order.service";
import { listProducts } from "@/lib/services/product.service";
import { getOrderStatusBadgeClass } from "@/lib/status-badge";
import UserModel from "@/models/User";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin");
  if (session.user.role !== "ADMIN") return null;

  await connectToDatabase();
  const [{ total: totalProducts, products }, orders, totalUsers] =
    await Promise.all([
      listProducts({ limit: 5 }),
      listAllOrders(),
      UserModel.countDocuments(),
    ]);

  const pendingOrders = orders.filter((o) => o.status === "PENDING").length;

  return (
    <div className="space-y-6">
      <div className="page-banner flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
            Executive Overview
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage store inventory, registered users, and customer orders.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/products/new"
            className="btn-primary inline-flex items-center gap-1.5 text-xs"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
          <Link href="/admin/products" className="btn-secondary text-xs">
            Manage Products
          </Link>
          <Link href="/admin/orders" className="btn-secondary text-xs">
            Manage Orders
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="store-card flex items-start justify-between border-l-4 border-l-blue-600 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Products
            </p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              {totalProducts}
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Package className="h-5 w-5" />
          </div>
        </div>

        <div className="store-card flex items-start justify-between border-l-4 border-l-indigo-600 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Orders
            </p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              {orders.length}
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <ShoppingBag className="h-5 w-5" />
          </div>
        </div>

        <div className="store-card flex items-start justify-between border-l-4 border-l-amber-500 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Pending Orders
            </p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-amber-600">
              {pendingOrders}
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="store-card flex items-start justify-between border-l-4 border-l-emerald-600 p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Users
            </p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              {totalUsers}
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Users className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="store-card p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-bold tracking-tight text-slate-900">
              Latest Products
            </h2>
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              All Products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="divide-y divide-slate-100 text-sm">
            {products.map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <span className="truncate font-medium text-slate-800">
                  {p.name}
                </span>
                <span className="shrink-0 font-bold text-slate-900">
                  ${p.price.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="store-card p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-bold tracking-tight text-slate-900">
              Recent Orders
            </h2>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              All Orders
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="divide-y divide-slate-100 text-sm">
            {orders.slice(0, 5).map((o) => (
              <li
                key={o.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <Link
                    href={`/admin/orders/${o.id}`}
                    className="font-bold text-blue-600 hover:underline"
                  >
                    {o.orderNumber}
                  </Link>
                  <p className="truncate text-xs text-slate-500">
                    {o.userEmail || "Customer"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getOrderStatusBadgeClass(
                    o.status
                  )}`}
                >
                  {o.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
