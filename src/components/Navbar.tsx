"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, ShoppingCart, User } from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";
import { useAuth, useCart } from "@/components/Providers";

interface NavbarProps {
  storeName?: string;
}

export default function Navbar({
  storeName = process.env.NEXT_PUBLIC_STORE_NAME || "ShopSphere",
}: NavbarProps) {
  const pathname = usePathname();
  const { user, status } = useAuth();
  const { totalItems, hydrated } = useCart();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-xs">
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-1 shadow-xs transition duration-200 group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt={`${storeName} Logo`}
              width={36}
              height={36}
              className="h-full w-full rounded-lg object-contain"
            />
          </div>
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              {storeName}
            </span>
            <span className="hidden text-[10px] font-bold uppercase tracking-widest text-blue-600 sm:block">
              Curated Store
            </span>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/70 bg-slate-100/80 p-1 text-sm">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3.5 py-1.5 font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-600/20"
                    : "text-slate-600 hover:bg-white hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold transition ${
              pathname === "/cart"
                ? "bg-blue-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart</span>
            {hydrated && totalItems > 0 && (
              <span
                className={`inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                  pathname === "/cart"
                    ? "bg-white text-blue-700"
                    : "bg-blue-600 text-white"
                }`}
              >
                {totalItems}
              </span>
            )}
          </Link>

          {status === "loading" ? (
            <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-400">
              Loading...
            </span>
          ) : user ? (
            <>
              <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 lg:inline-flex">
                <User className="h-3.5 w-3.5 text-blue-600" />
                {user.name}
              </span>
              <Link
                href="/dashboard"
                className={`rounded-xl px-3 py-1.5 font-medium transition ${
                  pathname === "/dashboard"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/orders"
                className={`rounded-xl px-3 py-1.5 font-medium transition ${
                  pathname.startsWith("/dashboard/orders")
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                My Orders
              </Link>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold transition ${
                    pathname.startsWith("/admin")
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-amber-100/90 text-amber-900 ring-1 ring-amber-300/60 hover:bg-amber-200"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin Panel
                </Link>
              )}
              <LogoutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`rounded-xl px-3.5 py-1.5 font-semibold transition ${
                  pathname === "/login"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                Login
              </Link>
              <Link href="/register" className="btn-primary py-1.5 px-4">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
