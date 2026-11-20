"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-TZ").format(price) + " TZS";
};

export default function CartPage() {
  const {
    cartItems,
    cartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const shipping = cartItems.length > 0 ? 0 : 0;
  const grandTotal = cartTotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <section className="border-b bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <p className="mb-2 text-sm font-medium text-blue-600">
              MICSHOP
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Shopping Cart
            </h1>
          </div>
        </section>

        <div className="mx-auto flex max-w-7xl justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="w-full max-w-lg rounded-2xl border bg-white px-6 py-14 text-center shadow-sm">
            <div className="text-6xl">🛒</div>

            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Looks like you have not added any products yet.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="mb-2 text-sm font-medium text-blue-600">
            MICSHOP
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Shopping Cart
          </h1>

          <p className="mt-3 text-gray-600">
            Review your items before checkout.
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Cart Items */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Cart Items
              </h2>

              <button
                type="button"
                onClick={clearCart}
                className="text-sm font-medium text-red-600 hover:text-red-700"
              >
                Clear Cart
              </button>
            </div>

            <div className="space-y-4">
              {cartItems.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl border bg-white p-4 shadow-sm sm:p-5"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    {/* Product Image */}
                    <Link
                      href={`/products/${product.id}`}
                      className="flex h-28 w-full shrink-0 items-center justify-center rounded-lg bg-gray-100 text-5xl sm:h-28 sm:w-28"
                    >
                      {product.image}
                    </Link>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/products/${product.id}`}
                            className="font-semibold text-gray-900 hover:text-blue-600"
                          >
                            {product.name}
                          </Link>

                          <p className="mt-1 text-sm text-gray-500">
                            {formatPrice(product.price)} each
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Stock: {product.stock}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(product.id)
                          }
                          className="text-sm font-medium text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                product.id,
                                product.quantity - 1,
                              )
                            }
                            disabled={product.quantity <= 1}
                            className="flex h-9 w-9 items-center justify-center rounded-l-lg border border-gray-300 bg-white text-lg font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            −
                          </button>

                          <div className="flex h-9 min-w-12 items-center justify-center border-y border-gray-300 bg-gray-50 px-3 text-sm font-semibold text-gray-900">
                            {product.quantity}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                product.id,
                                product.quantity + 1,
                              )
                            }
                            disabled={
                              product.quantity >= product.stock
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-r-lg border border-gray-300 bg-white text-lg font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>

                        {/* Item Total */}
                        <p className="text-lg font-bold text-gray-900">
                          {formatPrice(
                            product.price *
                              product.quantity,
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <Link
              href="/products"
              className="mt-6 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              ← Continue Shopping
            </Link>
          </section>

          {/* Order Summary */}
          <aside>
            <div className="sticky top-24 rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    Subtotal
                  </span>

                  <span className="font-medium text-gray-900">
                    {formatPrice(cartTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    Shipping
                  </span>

                  <span className="font-medium text-green-600">
                    Free
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900">
                      Total
                    </span>

                    <span className="text-xl font-bold text-gray-900">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
               href="/checkout"
               className="mt-6 block w-full rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
>
                 Proceed to Checkout
              </Link>

              <p className="mt-4 text-center text-xs text-gray-500">
                Secure checkout coming next.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}