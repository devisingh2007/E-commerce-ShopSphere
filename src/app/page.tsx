import Image from "next/image";

export default function HomePage() {
  const storeName = process.env.STORE_NAME || "NextStore";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header with Logo */}
      <header className="border-b bg-white py-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="NextStore Logo"
              width={140}
              height={35}
              priority
            />
          </div>
          <span className="text-sm font-medium text-slate-500">
            Welcome to {storeName}
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Discover Quality Products Every Day
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Your one-stop destination for premium electronics, fashion, and lifestyle essentials.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-blue-700 transition">
            Shop Catalog
          </button>
          <button className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Featured Products Placeholder */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Featured Collections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {["Electronics", "Footwear", "Accessories"].map((item) => (
            <div key={item} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm text-center">
              <h3 className="font-semibold text-slate-800 text-lg">{item}</h3>
              <p className="text-sm text-slate-500 mt-2">Explore the latest trending items.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}