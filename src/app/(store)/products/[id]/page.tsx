import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CheckCircle2, Star, XCircle } from "lucide-react";
import BackButton from "@/components/Backbutton";
import VariantSelector from "@/components/VariantSelector";
import QuantitySelector from "@/components/QuantitySelector";
import AddToCartButton from "@/components/AddToCartButton";
import ExpandableSection from "@/components/ExpandableSection";
import RelatedProducts from "@/components/RelatedProducts";
import {
  getProductById,
  getStaticProductIds,
} from "@/lib/services/product.service";

export const revalidate = 60;

export async function generateStaticParams() {
  const ids = await getStaticProductIds(10);
  return ids.map((id) => ({ id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="store-card p-6 sm:p-8">
      <BackButton />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm ring-1 ring-slate-900/5">
          <img
            src={product.images[0] || "/images/logo.png"}
            alt={product.name}
            className="h-full max-h-[440px] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-600/15">
                {product.category}
              </span>
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {product.brand}
              </span>
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-600/15">
                  <XCircle className="h-3.5 w-3.5" />
                  Out of Stock
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
              {product.name}
            </h1>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-700 ring-1 ring-amber-200">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-xs font-medium text-amber-800">
                ({product.numReviews || 0} reviews)
              </span>
            </div>

            <p className="mt-5 text-3xl font-black tracking-tight text-slate-900">
              ${product.price.toLocaleString()}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.description}
            </p>

            <div className="mt-5 border-t border-slate-100 pt-2">
              <VariantSelector variants={product.variants} />
              <QuantitySelector maxStock={product.stock} />
            </div>
          </div>

          <AddToCartButton
            productId={product.id}
            productName={product.name}
            inStock={product.stock > 0}
          />
        </div>
      </div>

      <ExpandableSection title="Product Specifications & Details">
        <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
            <span className="block text-xs font-medium text-slate-400">
              Brand
            </span>
            <strong className="text-slate-900">{product.brand}</strong>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
            <span className="block text-xs font-medium text-slate-400">
              Category
            </span>
            <strong className="text-slate-900">
              {product.category} / {product.subCategory || "General"}
            </strong>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
            <span className="block text-xs font-medium text-slate-400">
              Stock Available
            </span>
            <strong className="text-slate-900">{product.stock} units</strong>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
            <span className="block text-xs font-medium text-slate-400">
              Product ID
            </span>
            <strong className="font-mono text-xs text-slate-900">
              {product.id}
            </strong>
          </div>
        </div>
      </ExpandableSection>

      <Suspense
        fallback={
          <div className="mt-10 border-t border-slate-200 pt-8 text-sm text-slate-500">
            Loading related products...
          </div>
        }
      >
        <RelatedProducts
          category={product.category}
          currentProductId={product.id}
        />
      </Suspense>
    </div>
  );
}
