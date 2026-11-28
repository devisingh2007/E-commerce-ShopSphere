import Link from "next/link";

export default function ProductSidebar() {
  const categories = [
    { name: "All Products", href: "/products" },
    { name: "Electronics", href: "/products?category=electronics" },
    { name: "Footwear", href: "/products?category=footwear" },
    { name: "Apparel", href: "/products?category=apparel" },
    { name: "Accessories", href: "/products?category=accessories" },
  ];

  return (
    <aside className="w-64 shrink-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm h-fit">
      <h3 className="font-bold text-slate-900 text-lg mb-4">Filter Products</h3>
      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Categories</h4>
          <ul className="space-y-2 text-sm">
            {categories.map((cat) => (
              <li key={cat.name}>
                <Link href={cat.href} className="text-slate-700 hover:text-blue-600 block transition">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}