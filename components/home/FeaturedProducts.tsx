"use client";

import Link from "next/link";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

import {
  products,
  formatPrice,
} from "@/data/products";

export default function FeaturedProducts() {
  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  // Show first 8 products on the homepage
  const featuredProducts = products.slice(0, 8);

  const handleAddToCart = (
    product: (typeof products)[number],
  ) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
    });
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Our Products
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 max-w-2xl text-gray-600">
              Discover some of our popular products available
              at MICSHOP.
            </p>
          </div>

          <Link
            href="/products"
            className="w-fit text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            View All Products →
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product) => {
            const discount = Math.round(
              ((product.oldPrice - product.price) /
                product.oldPrice) *
                100,
            );

            const inWishlist = isInWishlist(product.id);

            return (
              <div
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Product Image */}
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gray-100 sm:h-56">
                  <Link
                    href={`/products/${product.id}`}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <span className="text-7xl transition duration-300 group-hover:scale-110 sm:text-8xl">
                      {product.image}
                    </span>
                  </Link>

                  {/* Discount */}
                  <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                    -{discount}%
                  </span>

                  {/* Wishlist */}
                  <button
                    type="button"
                    onClick={() =>
                      toggleWishlist({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        stock: product.stock,
                      })
                    }
                    aria-label={
                      inWishlist
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow-md transition ${
                      inWishlist
                        ? "text-red-500"
                        : "text-gray-500 hover:text-red-500"
                    }`}
                  >
                    {inWishlist ? "♥" : "♡"}
                  </button>
                </div>

                {/* Product Information */}
                <div className="p-4">
                  <Link href={`/products/${product.id}`}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      {product.category}
                    </p>

                    <h3 className="mt-1 line-clamp-1 font-semibold text-gray-900 transition group-hover:text-blue-600">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Rating */}
                  <div className="mt-2 flex items-center gap-1 text-sm">
                    <span className="text-yellow-500">
                      ★
                    </span>

                    <span className="font-medium text-gray-700">
                      {product.rating}
                    </span>

                    <span className="text-gray-400">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </span>

                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  </div>

                  {/* Stock */}
                  <div className="mt-2">
                    {product.stock > 0 ? (
                      <span className="text-xs font-medium text-green-600">
                        In Stock
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-red-600">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* Add to Cart */}
                  <button
                    type="button"
                    disabled={product.stock === 0}
                    onClick={() => handleAddToCart(product)}
                    className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    {product.stock > 0
                      ? "🛒 Add to Cart"
                      : "Out of Stock"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Bottom Link */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex rounded-lg border border-blue-600 px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}