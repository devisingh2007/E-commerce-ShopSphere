import Link from "next/link";

export default function Footer() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "ShopSphere";

  return (
    <footer className="border-t border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 py-14 text-sm text-slate-300">
      <div className="container mx-auto grid gap-10 px-4 md:grid-cols-3">
        <div>
          <span className="inline-block rounded-lg bg-blue-500/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-400 ring-1 ring-blue-500/20">
            {storeName}
          </span>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-400">
            Your everyday online storefront for electronics, apparel, home
            goods, and accessories powered by Next.js and MongoDB.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Storefront
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/products" className="hover:text-white transition">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/categories" className="hover:text-white transition">
                Categories
              </Link>
            </li>
            <li>
              <Link href="/shop/electronics" className="hover:text-white transition">
                Electronics Shop
              </Link>
            </li>
            <li>
              <Link href="/store" className="hover:text-white transition">
                Store Hub
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Company &amp; Support
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact Support
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-800/80 px-4 pt-6 text-xs text-slate-500 sm:flex-row">
        <span>&copy; 2026 {storeName}. All rights reserved.</span>
        <span>Built with Next.js App Router &amp; Tailwind CSS</span>
      </div>
    </footer>
  );
}
