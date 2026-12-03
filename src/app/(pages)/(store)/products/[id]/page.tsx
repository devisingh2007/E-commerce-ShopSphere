import VariantSelector from "@/components/VariantSelector";
import QuantitySelector from "@/components/QuantitySelector";
import AddToCartButton from "@/components/AddToCartButton";
import ExpandableSection from "@/components/ExpandableSection";
import { Product } from "@/types/product";

// Simulated product data
const dummyProduct: Product = {
  id: "prod-101",
  name: "Sony WH-1000XM5 Wireless Headphones",
  description: "Industry-leading noise canceling with two processors and 8 microphones.",
  price: 399,
  brand: "Sony",
  category: "Electronics",
  rating: 4.8,
  images: ["/images/headphones.jpg"],
  stock: 12,
  variants: [
    { id: "v1", name: "Black", inStock: true },
    { id: "v2", name: "Silver", inStock: true },
    { id: "v3", name: "Midnight Blue", inStock: false },
  ],
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = { ...dummyProduct, id };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Server-Rendered Content */}
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs uppercase font-semibold tracking-wider text-blue-600">
          {product.category} &bull; {product.brand}
        </span>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">{product.name}</h1>
        <p className="text-2xl font-extrabold text-slate-900 mt-2">${product.price}</p>
        <p className="text-slate-600 mt-3">{product.description}</p>
      </div>

      {/* Client Components for Interactivity */}
      <VariantSelector variants={product.variants} />
      <QuantitySelector maxStock={product.stock} />
      <AddToCartButton productId={product.id} productName={product.name} />

      {/* Children pattern: Server content inside Client Component */}
      <ExpandableSection title="Product Specifications & Details (Server Rendered)">
        <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
          <li>Battery Life: Up to 30 hours</li>
          <li>Weight: 250 grams</li>
          <li>Driver Unit: 30mm Precision engineered</li>
          <li>Product SKU: <span className="font-mono">{product.id}</span></li>
        </ul>
      </ExpandableSection>
    </div>
  );
}