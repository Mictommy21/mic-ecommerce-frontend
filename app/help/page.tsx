"use client";

import Link from "next/link";
import { useState } from "react";

const helpCategories = [
  {
    title: "Orders & Tracking",
    description: "Learn how to place, view, and track your orders.",
    icon: "📦",
  },
  {
    title: "Payments",
    description: "Get help with payment methods and payment issues.",
    icon: "💳",
  },
  {
    title: "Delivery",
    description: "Find information about delivery and shipping.",
    icon: "🚚",
  },
  {
    title: "Returns & Refunds",
    description: "Learn about returns, refunds, and order issues.",
    icon: "↩️",
  },
  {
    title: "Account",
    description: "Manage your profile, password, and account details.",
    icon: "👤",
  },
  {
    title: "Shopping",
    description: "Get help finding products and using your cart.",
    icon: "🛍️",
  },
];

const faqs = [
  {
    question: "Do I need an account to place an order?",
    answer:
      "No. MICSHOP supports guest checkout, so you can shop and place an order without creating an account.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once order tracking is connected to the MICSHOP backend, you will be able to view your order status from your account or using your order information.",
  },
  {
    question: "What payment methods are available?",
    answer:
      "MICSHOP is designed to support multiple payment methods. Available payment options will depend on the payment services connected to the platform.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "Order cancellation will depend on the order status and the cancellation rules configured by MICSHOP.",
  },
  {
    question: "Can I return a product?",
    answer:
      "Returns will depend on the product and MICSHOP's return policy. Contact support if you need help with a specific order.",
  },
  {
    question: "Can I shop without creating an account?",
    answer:
      "Yes. You can browse products, add items to your cart, and continue to checkout as a guest.",
  },
];

export default function HelpPage() {
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredFaqs = faqs.filter((faq) =>
    `${faq.question} ${faq.answer}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="/"
            className="text-sm font-medium text-blue-100 transition hover:text-white"
          >
            ← Back to Home
          </Link>

          <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">
            How can we help?
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Find answers to common questions about shopping, orders, payments,
            delivery, and your MICSHOP account.
          </p>

          {/* Search */}
          <div className="mx-auto mt-8 max-w-2xl">
            <div className="flex items-center rounded-2xl bg-white p-2 shadow-xl">
              <span className="px-3 text-xl">🔍</span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for help..."
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Browse help topics
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Choose a topic to find the information you need.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helpCategories.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                  {category.icon}
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-y border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Quick answers to common MICSHOP questions.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-white"
                    >
                      <span className="font-semibold text-gray-900">
                        {faq.question}
                      </span>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-lg text-gray-600 shadow-sm">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-gray-200 bg-white px-5 py-5">
                        <p className="text-sm leading-7 text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-12 text-center">
                <div className="text-4xl">🔎</div>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  No results found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try searching with a different keyword.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gray-900 px-6 py-10 text-center text-white sm:px-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl">
            💬
          </div>

          <h2 className="mt-5 text-2xl font-bold">
            Still need help?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-300">
            If you cannot find the answer you are looking for, our support
            section will help you get in touch with MICSHOP.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Contact Us
            </Link>

            <Link
              href="/products"
              className="rounded-xl border border-gray-700 bg-gray-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}