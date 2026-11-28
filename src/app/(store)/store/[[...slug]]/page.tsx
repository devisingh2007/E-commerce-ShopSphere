import { Suspense } from "react";
interface StoreCatchAllProps {
  params: Promise<{ slug?: string[] }>;
}


export default function StorePage({ params }: StoreCatchAllProps) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Store Catalog</h1>
      <Suspense fallback={<div className="mt-4 text-sm text-slate-500">Loading filters...</div>}>
        <Storedetails params={params} />
      </Suspense>
    </div>
  );
}
 async function Storedetails({ params }: StoreCatchAllProps) {
  const { slug } = await params;
 

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Store Main Hub</h1>
      {slug && slug.length > 0 ? (
        <p className="mt-2 text-slate-700">Sub-sections: {slug.join(" &gt; ")}</p>
      ) : (
        <p className="mt-2 text-slate-500">Welcome to Root Store! No sub-path specified.</p>
      )}
    </div>
  );
}