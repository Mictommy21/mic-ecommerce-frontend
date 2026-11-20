"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-TZ").format(price) + " TZS";
};

export default function CheckoutPage() {
  const router = useRouter();

  const {
    cartItems,
    cartTotal,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    paymentMethod: "cash",
  });

  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (cartItems.length === 0) {
      setError(
        "Your cart is empty. Please add products before checkout.",
      );
      return;
    }

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.city ||
      !formData.address
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const orderNumber = `MIC-${Date.now()}`;

    const orderData = {
      orderNumber,
      ...formData,
      total: cartTotal,
    };

    sessionStorage.setItem(
      "micshop_order",
      JSON.stringify(orderData),
    );

    clearCart();

    router.push("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto flex max-w-2xl justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="w-full rounded-2xl border bg-white px-6 py-14 text-center shadow-sm">
            <div className="text-6xl">🛒</div>

            <h1 className="mt-5 text-2xl font-bold text-gray-900">
              Your cart is empty
            </h1>

            <p className="mt-2 text-gray-500">
              Add some products before proceeding to checkout.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Shop Products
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
            Checkout
          </h1>

          <p className="mt-3 text-gray-600">
            Enter your details and review your order.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSubmit}
          className="grid gap-8 lg:grid-cols-[1fr_380px]"
        >
          {/* Customer Information */}
          <div className="space-y-6">
            <section className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">
                Customer Information
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="07XXXXXXXX"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Address */}
            <section className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">
                Delivery Address
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="city"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    City / Region
                  </label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Dar es Salaam"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Street / Delivery Address
                  </label>

                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your delivery address"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">
                Payment Method
              </h2>

              <div className="mt-6 space-y-3">
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={
                      formData.paymentMethod === "cash"
                    }
                    onChange={handleChange}
                    className="mt-1"
                  />

                  <div>
                    <p className="font-medium text-gray-900">
                      Cash on Delivery
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Pay when your order arrives.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="mobile"
                    checked={
                      formData.paymentMethod === "mobile"
                    }
                    onChange={handleChange}
                    className="mt-1"
                  />

                  <div>
                    <p className="font-medium text-gray-900">
                      Mobile Money
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Mobile payment integration will be added
                      later.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition hover:bg-gray-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={
                      formData.paymentMethod === "card"
                    }
                    onChange={handleChange}
                    className="mt-1"
                  />

                  <div>
                    <p className="font-medium text-gray-900">
                      Credit / Debit Card
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Card payment integration will be added
                      later.
                    </p>
                  </div>
                </label>
              </div>
            </section>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <aside>
            <div className="sticky top-24 rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">
                Your Order
              </h2>

              <div className="mt-6 space-y-4">
                {cartItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-3"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-2xl">
                      {product.image}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {product.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Qty: {product.quantity}
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-gray-900">
                      {formatPrice(
                        product.price * product.quantity,
                      )}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 border-t pt-5">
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

                <div className="flex items-center justify-between border-t pt-4">
                  <span className="text-lg font-semibold text-gray-900">
                    Total
                  </span>

                  <span className="text-xl font-bold text-gray-900">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700"
              >
                Place Order
              </button>

              <Link
                href="/cart"
                className="mt-3 block text-center text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                ← Back to Cart
              </Link>

              <p className="mt-5 text-center text-xs text-gray-500">
                Your order will be securely processed.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
