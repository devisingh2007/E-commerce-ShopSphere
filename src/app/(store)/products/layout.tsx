import ProductSidebar from "@/components/ProductSidebar";
import SidebarToggle from "@/components/SidebarToggle";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-8 md:flex-row">
        <SidebarToggle>
          <ProductSidebar />
        </SidebarToggle>
        <section className="min-w-0 flex-1">{children}</section>
      </div>
    </div>
  );
}
