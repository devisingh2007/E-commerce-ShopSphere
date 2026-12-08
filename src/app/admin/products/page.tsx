import Link from "next/link";
import { redirect } from "next/navigation";
import { Package, Pencil, Plus, Search } from "lucide-react";
import { auth } from "@/auth";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import { listProducts } from "@/lib/services/product.service";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; page?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin/products");
  if (session.user.role !== "ADMIN") return null;

  const params = await searchParams;
  const search = params.search || "";
  const page = Math.max(1, Number(params.page) || 1);

  const data = await listProducts({
    search: search || undefined,
    page,
    limit: 12,
    includeInactive: true,
  });

  return (
    <div className="space-y-5">
      <div className="page-banner flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Manage Products
            </h1>
            <p className="text-sm text-slate-600">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {data.products.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">{data.total}</span>{" "}
              products
            </p>
          </div>
        </div>
        <Link
          href="/admin/products/new"
          className="btn-primary inline-flex items-center gap-1.5 text-sm"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </Link>
      </div>

      <form
        method="GET"
        action="/admin/products"
        className="store-card flex flex-wrap items-center gap-2.5 p-3.5"
      >
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Search products by name or brand..."
            className="input-field pl-10"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800"
        >
          Search
        </button>
      </form>

      <div className="store-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3.5">Product</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Price</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5">Visibility</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {data.products.map((product) => (
                <tr key={product.id} className="transition hover:bg-slate-50/80">
                  <td className="px-4 py-3.5 font-medium text-slate-900">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0] || "/images/logo.png"}
                        alt={product.name}
                        className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 bg-slate-50 object-cover"
                      />
                      <div className="min-w-0">
                        <div className="max-w-xs truncate font-semibold text-slate-900">
                          {product.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {product.brand}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium capitalize text-slate-700">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-bold text-slate-900">
                    ${product.price.toLocaleString()}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        product.stock > 5
                          ? "bg-emerald-50 text-emerald-700"
                          : product.stock > 0
                          ? "bg-amber-50 text-amber-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          product.isActive !== false
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {product.isActive !== false ? "Active" : "Inactive"}
                      </span>
                      {product.isFeatured && (
                        <span className="inline-flex rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Pencil className="h-3 w-3" />
                        Edit
                      </Link>
                      <DeleteProductButton
                        productId={product.id}
                        productName={product.name}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          {data.page > 1 && (
            <Link
              href={`/admin/products?page=${data.page - 1}${
                search ? `&search=${encodeURIComponent(search)}` : ""
              }`}
              className="btn-secondary text-sm"
            >
              Previous
            </Link>
          )}
          <span className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-2xs">
            Page {data.page} of {data.totalPages}
          </span>
          {data.page < data.totalPages && (
            <Link
              href={`/admin/products?page=${data.page + 1}${
                search ? `&search=${encodeURIComponent(search)}` : ""
              }`}
              className="btn-secondary text-sm"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
