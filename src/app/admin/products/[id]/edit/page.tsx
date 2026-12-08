import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import { auth } from "@/auth";
import EditProductForm from "@/components/admin/EditProductForm";
import { getProductById } from "@/lib/services/product.service";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin/products");
  if (session.user.role !== "ADMIN") return null;

  const { id } = await params;
  const product = await getProductById(id, { includeInactive: true });

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-2xl space-y-5">
      <div className="page-banner p-6">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Products
        </Link>
        <div className="mt-3 flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Pencil className="h-4 w-4" />
          </div>
          <h1 className="truncate text-2xl font-extrabold tracking-tight text-slate-900">
            Edit Product: {product.name}
          </h1>
        </div>
      </div>

      <EditProductForm product={product} />
    </div>
  );
}
