"use client";

import { useState } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import QuantitySelector from "@/components/QuantitySelector";
import VariantSelector from "@/components/VariantSelector";
import { Product } from "@/types/product";

export default function ProductPurchaseControls({
  product,
}: {
  product: Product;
}) {
  const normalizedVariants = product.variants.map((variant) => ({
    ...variant,
    inStock: product.stock > 0 && variant.inStock,
  }));

  const initialVariant =
    normalizedVariants.find((v) => v.inStock) ?? normalizedVariants[0];

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    initialVariant?.id ?? "v1"
  );
  const [quantity, setQuantity] = useState<number>(product.stock > 0 ? 1 : 0);

  const selectedVariant =
    normalizedVariants.find((v) => v.id === selectedVariantId) ?? initialVariant;
  const variantAvailable =
    product.stock > 0 && (selectedVariant ? selectedVariant.inStock : true);

  return (
    <div>
      <div className="mt-5 border-t border-slate-100 pt-2">
        <VariantSelector
          variants={normalizedVariants}
          selectedId={selectedVariant?.id}
          onSelect={(variant) => setSelectedVariantId(variant.id)}
        />
        <QuantitySelector
          maxStock={product.stock}
          quantity={quantity}
          onChange={setQuantity}
        />
      </div>

      <AddToCartButton
        productId={product.id}
        productName={product.name}
        price={product.price}
        image={product.images[0] || "/images/logo.png"}
        maxStock={product.stock}
        variantId={selectedVariant?.id ?? "v1"}
        variantName={selectedVariant?.name ?? "Standard"}
        quantity={product.stock > 0 ? Math.max(1, quantity) : 0}
        inStock={variantAvailable}
      />
    </div>
  );
}
