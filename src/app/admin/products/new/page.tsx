import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { auth } from "@/auth";
import AddProductForm from "@/components/admin/AddProductForm";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/admin/products/new");
  if (session.user.role !== "ADMIN") return null;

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
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <PlusCircle className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Add New Product
          </h1>
        </div>
      </div>

      <AddProductForm />
    </div>
  );
}
