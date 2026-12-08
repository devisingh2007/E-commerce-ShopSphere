"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/Providers";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  price: number;
  image: string;
  maxStock: number;
  variantId?: string;
  variantName?: string;
  quantity?: number;
  inStock?: boolean;
}

export default function AddToCartButton({
  productId,
  productName,
  price,
  image,
  maxStock,
  variantId = "v1",
  variantName = "Standard",
  quantity = 1,
  inStock = true,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const canPurchase = inStock && maxStock > 0 && quantity > 0;

  const handleAddToCart = () => {
    if (!canPurchase) return;

    addItem(
      {
        productId,
        name: productName,
        price,
        image,
        variantId,
        variantName,
        maxStock,
      },
      quantity
    );

    setAdded(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setAdded(false);
    }, 2500);
  };

  return (
    <div className="mt-5 space-y-2.5">
      <button
        type="button"
        disabled={!canPurchase}
        onClick={handleAddToCart}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 ${
          !canPurchase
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
          {!canPurchase
            ? "Out of Stock"
            : added
            ? `Added ${quantity} (${variantName}) to Cart`
            : "Add to Cart"}
        </span>
      </button>

      {added && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-2.5 text-xs font-medium text-emerald-800">
          <span>Item saved in your shopping cart.</span>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1 font-bold text-emerald-900 hover:underline"
          >
            View Cart
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
