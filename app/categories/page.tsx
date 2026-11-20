import Link from "next/link";
import { categories, products } from "@/data/products";

const categoryInfo: Record<
  string,
  {
    description: string;
    icon: string;
  }
> = {
  Electronics: {
    description:
      "Phones, headphones, speakers, smart watches and more.",
    icon: "🎧",
  },
  Fashion: {
    description:
      "Clothing, bags, shoes and everyday fashion essentials.",
    icon: "👕",
  },
  "Home & Living": {
    description:
      "Furniture, lighting, kitchen items and home accessories.",
    icon: "🏠",
  },
  Beauty: {
    description:
      "Beauty products, skincare, personal care and more.",
    icon: "✨",
  },
  Sports: {
    description:
      "Sportswear, running gear, fitness equipment and accessories.",
    icon: "⚽",
  },
  Accessories: {
    description:
      "Watches, wallets, bags, jewelry and everyday accessories.",
    icon: "⌚",
  },
};

export default function CategoriesPage() {
  const visibleCategories = categories.filter(
    (category) => category !== "All"
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            MICSHOP
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Shop by Category
          </h1>

          <p className="mt-3 max-w-2xl text-gray-600">
            Explore our wide range of products and find exactly
            what you are looking for.
          </p>
        </div>
      </section>

      {/* Categories */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const categoryProducts = products.filter(
              (product) => product.category === category
            );

            const productCount = categoryProducts.length;

            const info = categoryInfo[category];

            return (
              <Link
                key={category}
                href={`/products?category=${encodeURIComponent(category)}`}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl transition group-hover:bg-blue-100">
                  {info?.icon}
                </div>

                {/* Content */}
                <div className="mt-6">
                  <h2 className="text-xl font-bold text-gray-900 transition group-hover:text-blue-600">
                    {category}
                  </h2>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                    {info?.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">
                      {productCount}{" "}
                      {productCount === 1 ? "product" : "products"}
                    </span>

                    <span className="text-sm font-semibold text-blue-600 transition group-hover:translate-x-1">
                      Shop now →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      {/* Bottom CTA */}
      <section className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Can't decide what to buy?
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-gray-500">
            Browse all our products and discover something you
            will love.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Browse All Products
          </Link>
        </div>
      </section>
    </div>
  );
}