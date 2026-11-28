import { Suspense } from 'react';
interface ProductDetailProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailProps) {

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Product Details</h1>
      <Suspense fallback={<div className="mt-4 text-sm text-slate-500">Loading filters...</div>}>
        <ProductDetailID params={params} />
      </Suspense>
    </div>
  )
}

async function ProductDetailID({ params }: ProductDetailProps) {
  const { id } = await params;

  return (

    <p className="mt-4 text-lg">
      Viewing details for Product ID: <span className="font-mono bg-blue-100 text-blue-800 px-2 py-1 rounded">{id}</span>
    </p>

  );
}