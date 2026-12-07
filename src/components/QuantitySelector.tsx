"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  maxStock: number;
  onChange?: (quantity: number) => void;
}

export default function QuantitySelector({
  maxStock,
  onChange,
}: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const safeMax = Math.max(1, maxStock);

  const increment = () => {
    if (quantity < safeMax) {
      const next = quantity + 1;
      setQuantity(next);
      onChange?.(next);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      const next = quantity - 1;
      setQuantity(next);
      onChange?.(next);
    }
  };

  return (
    <div className="my-4 flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-slate-700">Quantity:</span>
      <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xs">
        <button
          type="button"
          onClick={decrement}
          disabled={quantity <= 1 || maxStock <= 0}
          aria-label="Decrease quantity"
          className="bg-slate-50 px-3 py-2 text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-[3rem] px-4 py-1.5 text-center text-sm font-bold text-slate-900">
          {maxStock <= 0 ? 0 : quantity}
        </span>
        <button
          type="button"
          onClick={increment}
          disabled={quantity >= safeMax || maxStock <= 0}
          aria-label="Increase quantity"
          className="bg-slate-50 px-3 py-2 text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
        {maxStock > 0 ? `${maxStock} available` : "Out of stock"}
      </span>
    </div>
  );
}
