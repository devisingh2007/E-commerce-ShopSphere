import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "ShopSphere — Modern E-commerce",
  description: "Browse thousands of high-quality products across every category.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "ShopSphere";

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <Providers>
          <Navbar storeName={storeName} />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
