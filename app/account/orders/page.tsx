"use client";

import Link from "next/link";

type Order = {
  id: string;
  date: string;
  status: "Delivered" | "Processing" | "Shipped";
  total: number;
  items: number;
};

const orders: Order[] = [];

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-TZ").format(price) + " TZS";
};

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/profile"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            ← Back to Profile
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            My Orders
          </h1>

          <p className="mt-2 text-gray-600">
            View and track your MICSHOP orders.
          </p>
        </div>

        {/* Empty Orders */}
        {orders.length === 0 ? (
          <section className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-4xl">
              🛍️
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              No orders yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              You haven&apos;t placed any orders yet. Start shopping and your orders
              will appear here.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Start Shopping
            </Link>
          </section>
        ) : (
          <section className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Order</p>

                    <h2 className="mt-1 font-bold text-gray-900">
                      {order.id}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      {order.date}
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-xs text-gray-500">Items</p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {order.items}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Total</p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {formatPrice(order.total)}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status === "Delivered"
                          ? "bg-green-50 text-green-700"
                          : order.status === "Shipped"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-yellow-50 text-yellow-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Shopping CTA */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Link
            href="/profile"
            className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-center text-sm font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            Account Profile
          </Link>

          <Link
            href="/products"
            className="rounded-xl bg-gray-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
