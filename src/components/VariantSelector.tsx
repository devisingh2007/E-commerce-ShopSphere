"use client";

import { useState } from "react";
import { ProductVariant } from "@/types/product";

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedId?: string;
  onSelect?: (variant: ProductVariant) => void;
}

export default function VariantSelector({
  variants,
  selectedId: controlledId,
  onSelect,
}: VariantSelectorProps) {
  const firstAvailable =
    variants.find((v) => v.inStock)?.id || variants[0]?.id || "";
  const [internalId, setInternalId] = useState<string>(firstAvailable);

  if (!variants || variants.length === 0) {
    return null;
  }

  const activeId = controlledId ?? internalId;
  const selectedVariant = variants.find((v) => v.id === activeId);

  function handleSelect(variant: ProductVariant) {
    if (controlledId === undefined) {
      setInternalId(variant.id);
    }
    onSelect?.(variant);
  }

  return (
    <div className="my-4">
      <p className="mb-2.5 text-sm font-semibold text-slate-700">
        Select Variant:{" "}
        <span className="font-bold text-blue-600">
          {selectedVariant?.name || "None"}
        </span>
      </p>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const isSelected = variant.id === activeId;
          return (
            <button
              key={variant.id}
              type="button"
              disabled={!variant.inStock}
              onClick={() => handleSelect(variant)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-150 ${
                isSelected
                  ? "border-blue-600 bg-blue-50 text-blue-700 shadow-xs ring-4 ring-blue-500/15"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50"
              } disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400`}
            >
              {variant.name}
              {!variant.inStock && " (Out of Stock)"}
            </button>
          );
        })}
      </div>
    </div>
  );
}
