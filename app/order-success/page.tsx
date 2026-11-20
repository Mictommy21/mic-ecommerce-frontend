"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type OrderData = {
  orderNumber: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: string;
  total: number;
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-TZ").format(price) + " TZS";
};

const getPaymentMethodName = (paymentMethod: string) => {
  if (paymentMethod === "cash") {
    return "Cash on Delivery";
  }

  if (paymentMethod === "mobile") {
    return "Mobile Money";
  }

  return "Credit / Debit Card";
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<OrderData | null>(null);

  useEffect(() => {
    try {
      const savedOrder = sessionStorage.getItem(
        "micshop_order",
      );

      if (savedOrder) {
        const parsedOrder: OrderData = JSON.parse(savedOrder);

        setOrder(parsedOrder);
      }
    } catch (error) {
      console.error(
        "Failed to load order information:",
        error,
      );
    }
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto flex max-w-2xl justify-center px-4 py-20">
          <div className="w-full rounded-2xl border bg-white px-6 py-14 text-center shadow-sm">
            <div className="text-5xl">📦</div>

            <h1 className="mt-5 text-2xl font-bold text-gray-900">
              Order Not Found
            </h1>

            <p className="mt-2 text-gray-500">
              We could not find your recent order information.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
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
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="rounded-2xl border bg-white px-6 py-10 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
            ✓
          </div>

          <p className="mt-6 text-sm font-medium text-blue-600">
            MICSHOP
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Thank You For Your Order!
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Your order has been successfully received. We
            will process it and prepare it for delivery.
          </p>

          {/* Order Number */}
          <div className="mx-auto mt-7 max-w-md rounded-xl bg-blue-50 p-5">
            <p className="text-sm text-gray-500">
              Order Number
            </p>

            <p className="mt-1 text-xl font-bold text-blue-600">
              {order.orderNumber}
            </p>
          </div>
        </div>

        {/* Customer Information */}
        <section className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            Customer Information
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">
                Full Name
              </p>

              <p className="mt-1 font-medium text-gray-900">
                {order.fullName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Email
              </p>

              <p className="mt-1 font-medium text-gray-900">
                {order.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Phone
              </p>

              <p className="mt-1 font-medium text-gray-900">
                {order.phone}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Payment Method
              </p>

              <p className="mt-1 font-medium text-gray-900">
                {getPaymentMethodName(
                  order.paymentMethod,
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Delivery Information */}
        <section className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            Delivery Information
          </h2>

          <div className="mt-5">
            <p className="text-sm text-gray-500">
              City / Region
            </p>

            <p className="mt-1 font-medium text-gray-900">
              {order.city}
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Delivery Address
            </p>

            <p className="mt-1 font-medium text-gray-900">
              {order.address}
            </p>
          </div>
        </section>

        {/* Payment Summary */}
        <section className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            Order Summary
          </h2>

          <div className="mt-5 border-t pt-5">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">
                Order Total
              </span>

              <span className="text-xl font-bold text-gray-900">
                {formatPrice(order.total)}
              </span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/products"
            className="rounded-lg bg-blue-600 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}