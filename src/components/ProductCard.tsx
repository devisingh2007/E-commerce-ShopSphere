import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images[0] || "/images/logo.png";

  return (
    <div className="store-card group flex flex-col justify-between overflow-hidden hover:-translate-y-1">
      <div>
        <Link
          href={`/products/${product.id}`}
          className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
        >
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-blue-700 shadow-xs backdrop-blur-md ring-1 ring-slate-900/5">
            {product.category}
          </span>
          {product.stock === 0 ? (
            <span className="absolute top-3 right-3 rounded-full bg-red-600/95 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
              Out of Stock
            </span>
          ) : product.stock <= 5 ? (
            <span className="absolute top-3 right-3 rounded-full bg-amber-500/95 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
              Only {product.stock} left
            </span>
          ) : null}
        </Link>

        <div className="p-4 sm:p-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold tracking-wide text-indigo-600">
              {product.brand}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-bold text-amber-700 ring-1 ring-amber-200/80">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link href={`/products/${product.id}`}>
            <h3 className="line-clamp-2 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
              {product.name}
            </h3>
          </Link>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
            {product.description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-5">
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Price
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            ${product.price.toLocaleString()}
          </span>
        </div>
        <Link
          href={`/products/${product.id}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 ring-1 ring-blue-600/10 transition-all duration-200 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-sm"
        >
          Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
