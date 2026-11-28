interface StoreCatchAllProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function StorePage({ params }: StoreCatchAllProps) {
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