import ProductCard from "@/components/ProductCard";
import { listProducts } from "@/lib/services/product.service";

interface RelatedProductsProps {
  category: string;
  currentProductId: string;
}

export default async function RelatedProducts({
  category,
  currentProductId,
}: RelatedProductsProps) {
  const { products } = await listProducts({
    category,
    limit: 6,
  });

  const related = products
    .filter((item) => item.id !== currentProductId)
    .slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  return (
    <section className="mt-10 border-t border-slate-200 pt-8">
      <h2 className="mb-4 text-xl font-bold text-slate-900">
        Related Products in {category}
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
