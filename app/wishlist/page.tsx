"use client";

import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-TZ").format(price) + " TZS";
};

export default function WishlistPage() {
  const {
    wishlistItems,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">
                MICSHOP
              </p>

              <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                My Wishlist
              </h1>

              <p className="mt-2 text-gray-500">
                Products you have saved for later.
              </p>
            </div>

            {wishlistItems.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="w-fit rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                Clear Wishlist
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Wishlist Content */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {wishlistItems.length === 0 ? (
          /* Empty Wishlist */
          <div className="rounded-2xl border bg-white px-6 py-16 text-center shadow-sm">
            <div className="text-7xl">♡</div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Your Wishlist is Empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              You have not saved any products yet. Browse our
              products and add the ones you love to your wishlist.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            {/* Count */}
            <div className="mb-6">
              <p className="text-sm text-gray-500">
                {wishlistItems.length}{" "}
                {wishlistItems.length === 1
                  ? "product"
                  : "products"}{" "}
                saved
              </p>
            </div>

            {/* Products */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlistItems.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  {/* Product Image */}
                  <Link href={`/products/${product.id}`}>
                    <div className="flex h-64 items-center justify-center bg-gray-50 text-8xl">
                      {product.image}
                    </div>
                  </Link>

                  {/* Product Info */}
                  <div className="p-5">
                    <Link href={`/products/${product.id}`}>
                      <h2 className="font-semibold text-gray-900 transition hover:text-blue-600">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="mt-3 text-xl font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </p>

                    <p className="mt-2 text-sm text-green-600">
                      {product.stock > 0
                        ? "In Stock"
                        : "Out of Stock"}
                    </p>

                    {/* Actions */}
                    <div className="mt-5 flex gap-2">
                      <Link
                        href={`/products/${product.id}`}
                        className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        View Product
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromWishlist(product.id)
                        }
                        className="rounded-lg border border-red-200 px-3 py-2.5 text-red-600 transition hover:bg-red-50"
                        aria-label={`Remove ${product.name} from wishlist`}
                      >
                        ♥
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}