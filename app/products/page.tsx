"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import {
  products,
  categories,
  formatPrice,
  type Product,
} from "@/data/products";

export default function ProductsPage() {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const searchParams = useSearchParams();

  const categoryFromUrl = searchParams.get("category");
  const searchFromUrl = searchParams.get("search");

  const [search, setSearch] = useState(searchFromUrl || "");

  const [category, setCategory] = useState(
    categoryFromUrl || "All",
  );

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");

  const [addedProductId, setAddedProductId] = useState<number | null>(
    null,
  );

  useEffect(() => {
    setSearch(searchFromUrl || "");
  }, [searchFromUrl]);

  useEffect(() => {
    setCategory(categoryFromUrl || "All");
  }, [categoryFromUrl]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      result = result.filter((product) =>
        product.name
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
    }

    // Category
    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category,
      );
    }

    // Minimum price
    if (minPrice) {
      result = result.filter(
        (product) => product.price >= Number(minPrice),
      );
    }

    // Maximum price
    if (maxPrice) {
      result = result.filter(
        (product) => product.price <= Number(maxPrice),
      );
    }

    // Sorting
    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, category, minPrice, maxPrice, sort]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("default");
  };

  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) {
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
    });

    setAddedProductId(product.id);

    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  const handleWishlist = (product: Product) => {
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="mb-2 text-sm font-medium text-blue-600">
            MICSHOP
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Shop All Products
          </h1>

          <p className="mt-3 max-w-2xl text-gray-600">
            Discover quality products at competitive prices.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Mobile Filters */}
        <div className="mb-6 rounded-xl border bg-white p-4 lg:hidden">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Filters
          </h2>

          <div className="space-y-4">
            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Price Range
              </label>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Min TZS"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <input
                  type="number"
                  placeholder="Max TZS"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border bg-white p-5">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Filters
                </h2>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Clear
                </button>
              </div>

              {/* Category */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-900">
                  Category
                </h3>

                <div className="space-y-2">
                  {categories.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setCategory(item)}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                        category === item
                          ? "bg-blue-50 font-medium text-blue-600"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="mt-8 border-t pt-6">
                <h3 className="mb-3 text-sm font-semibold text-gray-900">
                  Price Range
                </h3>

                <div className="space-y-3">
                  <input
                    type="number"
                    placeholder="Minimum price"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <input
                    type="number"
                    placeholder="Maximum price"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Products Area */}
          <section>
            {/* Search + Sort */}
            <div className="mb-6 flex flex-col gap-4 rounded-xl border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-md">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden text-sm text-gray-500 sm:block">
                  {filteredProducts.length} products
                </span>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="default">Sort by</option>

                  <option value="rating">
                    Highest Rated
                  </option>

                  <option value="price-low">
                    Price: Low to High
                  </option>

                  <option value="price-high">
                    Price: High to Low
                  </option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => {
                  const isAdded =
                    addedProductId === product.id;

                  const productInWishlist = isInWishlist(
                    product.id,
                  );

                  const isOutOfStock = product.stock <= 0;

                  const discount = Math.round(
                    ((product.oldPrice - product.price) /
                      product.oldPrice) *
                      100,
                  );

                  return (
                    <div
                      key={product.id}
                      className="group relative overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      {/* Wishlist */}
                      <button
                        type="button"
                        onClick={() => handleWishlist(product)}
                        aria-label={
                          productInWishlist
                            ? `Remove ${product.name} from wishlist`
                            : `Add ${product.name} to wishlist`
                        }
                        className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border bg-white text-xl shadow-sm transition ${
                          productInWishlist
                            ? "border-red-200 text-red-500 hover:bg-red-50"
                            : "border-gray-200 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                        }`}
                      >
                        {productInWishlist ? "♥" : "♡"}
                      </button>

                      {/* Discount */}
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                        -{discount}%
                      </span>

                      {/* Product Image */}
                      <Link href={`/products/${product.id}`}>
                        <div className="flex h-56 items-center justify-center bg-gray-100 text-7xl transition group-hover:bg-gray-50">
                          <span className="transition duration-300 group-hover:scale-110">
                            {product.image}
                          </span>
                        </div>
                      </Link>

                      <div className="p-5">
                        {/* Category + Stock */}
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                            {product.category}
                          </span>

                          <span
                            className={`text-xs font-medium ${
                              isOutOfStock
                                ? "text-red-500"
                                : "text-gray-500"
                            }`}
                          >
                            {isOutOfStock
                              ? "Out of Stock"
                              : `${product.stock} left`}
                          </span>
                        </div>

                        {/* Product Name */}
                        <Link href={`/products/${product.id}`}>
                          <h3 className="font-semibold text-gray-900 transition group-hover:text-blue-600">
                            {product.name}
                          </h3>
                        </Link>

                        {/* Rating */}
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">
                            ⭐ {product.rating}
                          </span>

                          <span className="text-xs text-gray-500">
                            ({product.reviews} reviews)
                          </span>
                        </div>

                        {/* Price */}
                        <div className="mt-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-lg font-bold text-gray-900">
                              {formatPrice(product.price)}
                            </span>

                            <span className="text-sm text-gray-400 line-through">
                              {formatPrice(product.oldPrice)}
                            </span>
                          </div>
                        </div>

                        {/* Add to Cart */}
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() =>
                            handleAddToCart(product)
                          }
                          className={`mt-4 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition ${
                            isOutOfStock
                              ? "cursor-not-allowed bg-gray-300"
                              : isAdded
                                ? "bg-green-600"
                                : "bg-blue-600 hover:bg-blue-700"
                          }`}
                        >
                          {isOutOfStock
                            ? "Out of Stock"
                            : isAdded
                              ? "✓ Added to Cart"
                              : "Add to Cart"}
                        </button>

                        {/* View Details */}
                        <Link
                          href={`/products/${product.id}`}
                          className="mt-2 block w-full rounded-lg border border-gray-200 px-4 py-2.5 text-center text-sm font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* No Products */
              <div className="rounded-xl border bg-white px-6 py-16 text-center">
                <div className="text-5xl">🔍</div>

                <h2 className="mt-4 text-xl font-semibold text-gray-900">
                  No products found
                </h2>

                <p className="mt-2 text-gray-500">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}