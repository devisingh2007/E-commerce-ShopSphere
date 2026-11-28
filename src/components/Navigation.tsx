"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="flex gap-4 p-4 bg-slate-900 text-white">
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 py-1 rounded transition ${
              isActive ? "bg-blue-600 font-bold" : "hover:bg-slate-800"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}