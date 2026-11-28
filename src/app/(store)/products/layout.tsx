import ProductSidebar from "@/components/ProductSidebar";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <ProductSidebar />
        <section className="flex-1">{children}</section>
      </div>
    </div>
  );
}