"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  maxStock: number;
  quantity?: number;
  onChange?: (quantity: number) => void;
}

export default function QuantitySelector({
  maxStock,
  quantity: controlledQuantity,
  onChange,
}: QuantitySelectorProps) {
  const [internalQuantity, setInternalQuantity] = useState<number>(1);
  const safeMax = Math.max(1, maxStock);
  const currentQuantity =
    maxStock <= 0
      ? 0
      : Math.max(1, Math.min(controlledQuantity ?? internalQuantity, safeMax));

  const updateQuantity = (next: number) => {
    if (controlledQuantity === undefined) {
      setInternalQuantity(next);
    }
    onChange?.(next);
  };

  const increment = () => {
    if (currentQuantity < safeMax) {
      updateQuantity(currentQuantity + 1);
    }
  };

  const decrement = () => {
    if (currentQuantity > 1) {
      updateQuantity(currentQuantity - 1);
    }
  };

  return (
    <div className="my-4 flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-slate-700">Quantity:</span>
      <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xs">
        <button
          type="button"
          onClick={decrement}
          disabled={currentQuantity <= 1 || maxStock <= 0}
          aria-label="Decrease quantity"
          className="bg-slate-50 px-3 py-2 text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-[3rem] px-4 py-1.5 text-center text-sm font-bold text-slate-900">
          {currentQuantity}
        </span>
        <button
          type="button"
          onClick={increment}
          disabled={currentQuantity >= safeMax || maxStock <= 0}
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
