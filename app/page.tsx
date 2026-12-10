import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default async function HomePage() {
  const products = await getProducts().catch(() => []);

  // আজ দাম বেড়েছে (Top 6 Risers)
  const risers = products
    .filter((p) => p.change.dir === "up")
    .sort((a, b) => b.change.pct - a.change.pct)
    .slice(0, 6);

  // আজ দাম কমেছে (Top 6 Fallers)
  const fallers = products
    .filter((p) => p.change.dir === "down")
    .sort((a, b) => b.change.pct - a.change.pct)
    .slice(0, 6);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {/* Hero / Banner Section */}
      <section className="bg-green-50 border border-green-100 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-xl">
          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
            প্রতিদিনের বাজারদর আপডেট
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            নিত্যপ্রয়োজনীয় পণ্যের আজকের বাজার দর
          </h1>
          <p className="text-gray-600 text-base sm:text-lg">
            চাল, ডাল, তেল, সবজি, মাছ ও মাংসের সর্বশেষ খুচরা বাজারদর জানুন এক নজরে।
          </p>
          <a
            href="#সব-পণ্য"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition"
          >
            সব পণ্য দেখুন ↓
          </a>
        </div>

        <img
          src="/bazar-hero.png"
          alt="বাজার দর হিরো"
          className="w-64 sm:w-80 h-auto object-contain"
        />
      </section>

      {/* Section A: আজ দাম বেড়েছে ▲ */}
      {risers.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            আজ দাম বেড়েছে <span className="text-green-600">▲</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {risers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Section B: আজ দাম কমেছে ▼ */}
      {fallers.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            আজ দাম কমেছে <span className="text-red-600">▼</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fallers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Section C: সব পণ্য */}
      <section id="সব-পণ্য" className="scroll-mt-24">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">সব পণ্য</h2>
          <p className="text-gray-500 text-sm mt-1">
            যেকোনো পণ্যের ওপর ক্লিক করে বাজারভিত্তিক বিস্তারিত দাম দেখুন।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}