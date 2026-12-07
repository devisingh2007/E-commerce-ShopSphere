import Link from "next/link";
import { Filter } from "lucide-react";

export default function ProductSidebar() {
  const categories = [
    { name: "All Products", href: "/products" },
    { name: "Electronics", href: "/products?category=Electronics" },
    { name: "Clothing", href: "/products?category=Clothing" },
    { name: "Footwear", href: "/products?category=Footwear" },
    { name: "Accessories", href: "/products?category=Accessories" },
    { name: "Home", href: "/products?category=Home" },
    { name: "Audio", href: "/products?category=Audio" },
  ];

  const subcategories = [
    { name: "Mobile & Accessories", href: "/categories/electronics/mobile" },
    { name: "Tablets", href: "/products?category=Electronics&subCategory=tablets" },
    { name: "Chargers", href: "/products?category=Electronics&subCategory=chargers" },
    { name: "Bedding", href: "/products?category=Home&subCategory=bedding" },
  ];

  const brands = ["Anker", "Spigen", "Sony", "Nike", "Apple", "Samsung"];

  const priceRanges = [
    { label: "Under $5,000", href: "/products?maxPrice=5000" },
    { label: "$5,000 – $25,000", href: "/products?minPrice=5000&maxPrice=25000" },
    { label: "$25,000+", href: "/products?minPrice=25000" },
  ];

  return (
    <aside className="store-card p-5 md:sticky md:top-24">
      <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Filter className="h-4 w-4" />
        </div>
        <h3 className="text-base font-bold text-slate-900">Filter Catalog</h3>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Categories
          </h4>
          <ul className="space-y-1 text-sm">
            {categories.map((cat) => (
              <li key={cat.name}>
                <Link
                  href={cat.href}
                  className="block rounded-xl px-3 py-1.5 font-medium text-slate-700 transition-all hover:translate-x-0.5 hover:bg-blue-50 hover:text-blue-700"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Subcategories
          </h4>
          <ul className="space-y-1 text-sm">
            {subcategories.map((sub) => (
              <li key={sub.name}>
                <Link
                  href={sub.href}
                  className="block rounded-xl px-3 py-1.5 font-medium text-slate-700 transition-all hover:translate-x-0.5 hover:bg-blue-50 hover:text-blue-700"
                >
                  {sub.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Popular Brands
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {brands.map((brand) => (
              <Link
                key={brand}
                href={`/products?brand=${encodeURIComponent(brand)}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Price Range
          </h4>
          <ul className="space-y-1 text-sm">
            {priceRanges.map((range) => (
              <li key={range.label}>
                <Link
                  href={range.href}
                  className="block rounded-xl px-3 py-1.5 font-medium text-slate-700 transition-all hover:translate-x-0.5 hover:bg-blue-50 hover:text-blue-700"
                >
                  {range.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
