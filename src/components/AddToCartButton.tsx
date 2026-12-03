"use client";

import { useState } from "react";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
}

export default function AddToCartButton({ productId, productName }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    console.log(`Product added to cart: ${productName} (ID: ${productId})`);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      className={`w-full py-3 px-6 rounded-lg font-bold text-white transition shadow-md ${
        added ? "bg-emerald-600" : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {added ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}