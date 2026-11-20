"use client";

import Link from "next/link";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

import {
  products,
  formatPrice,
} from "@/data/products";

export default function NewArrivals() {
  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  /*
   * For now, products 5-8 are displayed as
   * New Arrivals.
   *
   * Later, when products come from the backend,
   * we can sort them by createdAt instead.
   */
  const newProducts = products.slice(4, 8);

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
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =====================================================
            HEADER
        ====================================================== */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Just arrived
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
              New Arrivals
            </h2>

            <p className="mt-3 max-w-2xl text-gray-600">
              Be the first to discover products newly added to
              MICSHOP.
            </p>
          </div>

          <Link
            href="/products?sort=newest"
            className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            See All New Products →
          </Link>
        </div>

        {/* =====================================================
            PRODUCTS
        ====================================================== */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newProducts.map((product) => {
            const inWishlist = isInWishlist(product.id);

            return (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* =================================================
                    PRODUCT IMAGE
                ================================================== */}
                <div className="relative">
                  <Link
                    href={`/products/${product.id}`}
                    className="block"
                  >
                    <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gray-100">
                      {/* New Badge */}
                      <span className="absolute left-4 top-4 z-10 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                        New
                      </span>

                      {/* Product Image */}
                      <div className="text-8xl transition duration-300 group-hover:scale-110">
                        {product.image}
                      </div>
                    </div>
                  </Link>

                  {/* =================================================
                      WISHLIST BUTTON
                  ================================================== */}
                  <button
                    type="button"
                    aria-label={
                      inWishlist
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    onClick={() =>
                      toggleWishlist({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        stock: product.stock,
                      })
                    }
                    className={`absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-md transition ${
                      inWishlist
                        ? "text-red-500"
                        : "text-gray-500 hover:text-red-500"
                    }`}
                  >
                    {inWishlist ? "♥" : "♡"}
                  </button>
                </div>

                {/* =================================================
                    PRODUCT DETAILS
                ================================================== */}
                <div className="p-5">
                  {/* Category */}
                  <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
                    {product.category}
                  </p>

                  {/* Product Name */}
                  <Link href={`/products/${product.id}`}>
                    <h3 className="mt-2 line-clamp-1 text-base font-semibold text-gray-900 transition hover:text-blue-600">
                      {product.name}
                    </h3>
                  </Link>

                  {/* =================================================
                      RATING
                  ================================================== */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-sm text-yellow-500">
                      {"★".repeat(Math.floor(product.rating))}
                    </span>

                    <span className="text-xs text-gray-500">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* =================================================
                      PRICE
                  ================================================== */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-lg font-bold text-gray-950">
                      {formatPrice(product.price)}
                    </span>

                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  </div>

                  {/* =================================================
                      STOCK
                  ================================================== */}
                  <div className="mt-2">
                    {product.stock > 0 ? (
                      <span className="text-xs font-medium text-green-600">
                        {product.stock} available
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-red-600">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* =================================================
                      ADD TO CART
                  ================================================== */}
                  <button
                    type="button"
                    disabled={product.stock === 0}
                    onClick={() => handleAddToCart(product)}
                    className="mt-5 w-full rounded-xl bg-gray-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    {product.stock > 0
                      ? "🛒 Add to Cart"
                      : "Out of Stock"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}