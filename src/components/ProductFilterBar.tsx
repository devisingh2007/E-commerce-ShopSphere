"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types/product";

interface ProductFilterBarProps {
  initialProducts: Product[];
}

export default function ProductFilterBar({
  initialProducts,
}: ProductFilterBarProps) {
  const [quickFilter, setQuickFilter] = useState("");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const filteredProducts = initialProducts.filter((product) => {
    if (onlyInStock && product.stock <= 0) {
      return false;
    }
    if (!quickFilter.trim()) {
      return true;
    }
    const q = quickFilter.toLowerCase();
    return (
      product.name.toLowerCase().includes(q) ||
      product.brand.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs ring-1 ring-slate-900/5">
        <div className="relative flex flex-1 items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
          <label htmlFor="quick-filter" className="sr-only">
            Quick Filter
          </label>
          <input
            id="quick-filter"
            type="text"
            value={quickFilter}
            onChange={(e) => setQuickFilter(e.target.value)}
            placeholder="Instant filter on displayed items..."
            className="input-field max-w-sm py-2 pl-9"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          In stock only ({filteredProducts.length})
        </label>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="store-card p-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            No displayed products match &quot;{quickFilter}&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
