import Link from "next/link";

import { categories } from "@/data/products";

const categoryIcons: Record<string, string> = {
  Electronics: "📱",
  Fashion: "👕",
  "Home & Living": "🏠",
  Beauty: "✨",
  Sports: "⚽",
  Accessories: "👜",
};

const categoryDescriptions: Record<string, string> = {
  Electronics: "Phones, gadgets and electronics",
  Fashion: "Clothes, shoes and style",
  "Home & Living": "Everything for your home",
  Beauty: "Beauty and personal care",
  Sports: "Sports and fitness products",
  Accessories: "Useful everyday accessories",
};

export default function Categories() {
  const visibleCategories = categories.filter(
    (category) => category !== "All",
  );

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Shop by Category
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Find What You Need
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Explore our product categories and discover
            something perfect for you.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {visibleCategories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(
                category,
              )}`}
              className="group rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl transition duration-300 group-hover:scale-110 group-hover:bg-blue-100">
                {categoryIcons[category] ?? "🛍️"}
              </div>

              {/* Name */}
              <h3 className="mt-4 font-semibold text-gray-900 transition group-hover:text-blue-600">
                {category}
              </h3>

              {/* Description */}
              <p className="mt-2 text-xs leading-5 text-gray-500">
                {categoryDescriptions[category] ??
                  "Explore our products"}
              </p>

              {/* Arrow */}
              <div className="mt-4 text-sm font-semibold text-blue-600 opacity-0 transition duration-300 group-hover:opacity-100">
                Shop Now →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}