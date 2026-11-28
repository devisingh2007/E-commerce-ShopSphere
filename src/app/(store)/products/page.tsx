import { Suspense } from "react";

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
  }>;
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Product Catalog</h1>
      <Suspense fallback={<div className="mt-4 text-sm text-slate-500">Loading filters...</div>}>
        <ProductFilters searchParams={searchParams} />
      </Suspense>
    </div>
  );
}


 async function ProductFilters({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || "All Products";
  const page = params.page || "1";
  const sort = params.sort || "default";

  return (
    <div className="p-8">
      
        <p><strong>Query:</strong> {search}</p>
        <p><strong>Page:</strong> {page}</p>
        <p><strong>Sort By:</strong> {sort}</p>
      </div>
    
  );
}