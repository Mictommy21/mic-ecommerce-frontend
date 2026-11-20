"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

import {
  products,
  formatPrice,
} from "@/data/products";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const { addToCart } = useCart();
  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const productId = Number(params.id);

  const product = products.find(
    (item) => item.id === productId,
  );

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4">
          <div className="text-center">
            <div className="mb-4 text-6xl">😕</div>

            <h1 className="text-3xl font-bold text-gray-900">
              Product Not Found
            </h1>

            <p className="mt-3 text-gray-600">
              The product you are looking for does not exist.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id,
    )
    .slice(0, 4);

  const discount = Math.round(
    ((product.oldPrice - product.price) /
      product.oldPrice) *
      100,
  );

  const totalPrice = product.price * quantity;

  const handleDecrease = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleIncrease = () => {
    setQuantity((current) =>
      Math.min(product.stock, current + 1),
    );
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
      });
    }

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/cart");
  };

  const handleWishlist = () => {
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
    });
  };

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Link
              href="/"
              className="text-gray-500 transition hover:text-blue-600"
            >
              Home
            </Link>

            <span className="text-gray-400">/</span>

            <Link
              href="/products"
              className="text-gray-500 transition hover:text-blue-600"
            >
              Products
            </Link>

            <span className="text-gray-400">/</span>

            <Link
              href={`/products?category=${encodeURIComponent(
                product.category,
              )}`}
              className="text-gray-500 transition hover:text-blue-600"
            >
              {product.category}
            </Link>

            <span className="text-gray-400">/</span>

            <span className="font-medium text-gray-900">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Product Image */}
          <section>
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="flex min-h-[450px] items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <span className="text-[180px] leading-none">
                  {product.image}
                </span>
              </div>
            </div>

            {/* Thumbnail */}
            <div className="mt-4 flex gap-3">
              <div className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-blue-600 bg-white text-4xl shadow-sm">
                {product.image}
              </div>
            </div>
          </section>

          {/* Product Information */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            {/* Category */}
            <div className="mb-3">
              <Link
                href={`/products?category=${encodeURIComponent(
                  product.category,
                )}`}
                className="text-sm font-semibold uppercase tracking-wide text-blue-600 hover:text-blue-700"
              >
                {product.category}
              </Link>
            </div>

            {/* Name */}
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                <span className="text-lg text-yellow-500">
                  ★
                </span>

                <span className="font-semibold text-gray-900">
                  {product.rating}
                </span>
              </div>

              <span className="text-gray-300">|</span>

              <span className="text-sm text-gray-600">
                {product.reviews} reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 border-y border-gray-200 py-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>

                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>

                <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
                  -{discount}%
                </span>
              </div>

              <p className="mt-2 text-sm text-green-600">
                You save{" "}
                {formatPrice(
                  product.oldPrice - product.price,
                )}
              </p>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Description
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                {product.description}
              </p>
            </div>

            {/* Stock */}
            <div className="mt-6">
              {product.stock > 0 ? (
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

                  <span className="text-sm font-medium text-green-600">
                    In Stock
                  </span>

                  <span className="text-sm text-gray-500">
                    ({product.stock} available)
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />

                  <span className="text-sm font-medium text-red-600">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            {/* Quantity */}
            {product.stock > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-semibold text-gray-900">
                  Quantity
                </h3>

                <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-300">
                  <button
                    type="button"
                    onClick={handleDecrease}
                    disabled={quantity <= 1}
                    className="h-11 w-11 text-lg font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    −
                  </button>

                  <div className="flex h-11 w-14 items-center justify-center border-x border-gray-300 font-semibold text-gray-900">
                    {quantity}
                  </div>

                  <button
                    type="button"
                    onClick={handleIncrease}
                    disabled={quantity >= product.stock}
                    className="h-11 w-11 text-lg font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Total */}
            {product.stock > 0 && (
              <div className="mt-5 rounded-xl bg-gray-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Total
                  </span>

                  <span className="text-xl font-bold text-gray-900">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-6 space-y-3">
              {product.stock > 0 ? (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={`rounded-xl px-5 py-3.5 font-semibold transition ${
                        added
                          ? "bg-green-600 text-white"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {added
                        ? "✓ Added to Cart"
                        : "🛒 Add to Cart"}
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="rounded-xl border-2 border-blue-600 bg-white px-5 py-3.5 font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                      Buy Now
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleWishlist}
                    className={`w-full rounded-xl border px-5 py-3.5 font-semibold transition ${
                      inWishlist
                        ? "border-red-200 bg-red-50 text-red-600"
                        : "border-gray-300 bg-white text-gray-700 hover:border-red-300 hover:text-red-600"
                    }`}
                  >
                    {inWishlist
                      ? "♥ Remove from Wishlist"
                      : "♡ Add to Wishlist"}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-xl bg-gray-300 px-5 py-3.5 font-semibold text-gray-500"
                >
                  Out of Stock
                </button>
              )}
            </div>

            {/* Benefits */}
            <div className="mt-8 grid gap-4 border-t border-gray-200 pt-6 sm:grid-cols-3">
              <div className="text-center">
                <div className="text-2xl">🚚</div>
                <p className="mt-2 text-sm font-semibold text-gray-900">
                  Fast Delivery
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Quick delivery
                </p>
              </div>

              <div className="text-center">
                <div className="text-2xl">🔒</div>
                <p className="mt-2 text-sm font-semibold text-gray-900">
                  Secure Payment
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Safe checkout
                </p>
              </div>

              <div className="text-center">
                <div className="text-2xl">↩️</div>
                <p className="mt-2 text-sm font-semibold text-gray-900">
                  Easy Returns
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Simple returns
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  You may also like
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                  Related Products
                </h2>
              </div>

              <Link
                href={`/products?category=${encodeURIComponent(
                  product.category,
                )}`}
                className="hidden text-sm font-semibold text-blue-600 hover:text-blue-700 sm:block"
              >
                View More →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => {
                const itemDiscount = Math.round(
                  ((item.oldPrice - item.price) /
                    item.oldPrice) *
                    100,
                );

                return (
                  <Link
                    key={item.id}
                    href={`/products/${item.id}`}
                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    {/* Image */}
                    <div className="relative flex h-48 items-center justify-center bg-gray-100 sm:h-56">
                      <span className="text-7xl transition duration-300 group-hover:scale-110 sm:text-8xl">
                        {item.image}
                      </span>

                      <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                        -{itemDiscount}%
                      </span>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <p className="text-xs font-medium text-blue-600">
                        {item.category}
                      </p>

                      <h3 className="mt-1 line-clamp-1 font-semibold text-gray-900">
                        {item.name}
                      </h3>

                      <div className="mt-2 flex items-center gap-1 text-sm">
                        <span className="text-yellow-500">
                          ★
                        </span>

                        <span className="font-medium text-gray-700">
                          {item.rating}
                        </span>

                        <span className="text-gray-400">
                          ({item.reviews})
                        </span>
                      </div>

                      <div className="mt-3">
                        <span className="font-bold text-gray-900">
                          {formatPrice(item.price)}
                        </span>

                        <span className="ml-2 text-xs text-gray-400 line-through">
                          {formatPrice(item.oldPrice)}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}