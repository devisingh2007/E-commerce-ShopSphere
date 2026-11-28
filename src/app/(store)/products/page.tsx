interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const search = params.search || "All Products";
  const page = params.page || "1";
  const sort = params.sort || "default";

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Product Catalog</h1>
      <div className="mt-4 bg-slate-100 p-4 rounded-lg space-y-2 text-sm">
        <p><strong>Query:</strong> {search}</p>
        <p><strong>Page:</strong> {page}</p>
        <p><strong>Sort By:</strong> {sort}</p>
      </div>
    </div>
  );
}