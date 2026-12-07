"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  inStock?: boolean;
}

export default function AddToCartButton({
  productId,
  productName,
  inStock = true,
}: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!inStock) return;
    setAdded(true);
    console.log(`Added to cart preview: ${productName} (ID: ${productId})`);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-5">
      <button
        type="button"
        disabled={!inStock}
        onClick={handleAddToCart}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 ${
          !inStock
            ? "bg-slate-400 shadow-none"
            : added
            ? "bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-600/25"
            : "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-600/25 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg"
        }`}
      >
        {added ? (
          <Check className="h-4 w-4" />
        ) : (
          <ShoppingBag className="h-4 w-4" />
        )}
        <span>
          {!inStock ? "Out of Stock" : added ? "Added to Cart!" : "Add to Cart"}
        </span>
      </button>
    </div>
  );
}
