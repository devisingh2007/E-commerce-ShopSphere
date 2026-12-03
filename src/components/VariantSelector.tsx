"use client";

import { useState } from "react";

interface QuantitySelectorProps {
  maxStock: number;
  onChange?: (quantity: number) => void;
}

export default function QuantitySelector({ maxStock, onChange }: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState<number>(1);

  const increment = () => {
    if (quantity < maxStock) {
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
    <div className="my-4 flex items-center gap-3">
      <span className="text-sm font-semibold text-slate-700">Quantity:</span>
      <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
        <button
          onClick={decrement}
          disabled={quantity <= 1}
          className="px-3 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold transition"
        >
          -
        </button>
        <span className="px-4 py-1 text-sm font-semibold text-slate-800 min-w-[2.5rem] text-center">
          {quantity}
        </span>
        <button
          onClick={increment}
          disabled={quantity >= maxStock}
          className="px-3 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold transition"
        >
          +
        </button>
      </div>
      <span className="text-xs text-slate-500">({maxStock} available)</span>
    </div>
  );
}