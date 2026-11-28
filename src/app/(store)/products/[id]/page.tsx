interface ProductDetailProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { id } = await params;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Product Details</h1>
      <p className="mt-4 text-lg">
        Viewing details for Product ID: <span className="font-mono bg-blue-100 text-blue-800 px-2 py-1 rounded">{id}</span>
      </p>
    </div>
  );
}