"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      fullName: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <Link
            href="/"
            className="text-sm font-medium text-blue-100 transition hover:text-white"
          >
            ← Back to Home
          </Link>

          <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Have a question or need help with your shopping experience?
            Send us a message and we&apos;ll help you with your request.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Support Information */}
          <div>
            <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Customer Support
              </p>

              <h2 className="mt-3 text-2xl font-bold text-gray-900">
                We&apos;re here to help
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Whether you have a question about an order, payment, delivery,
                product, or your account, you can contact MICSHOP through the
                support form.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    📦
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Order Support
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Questions about orders, order status, or delivery.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    💳
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Payment Support
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Help with payment methods or payment problems.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    🛍️
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Product Support
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Questions about products, availability, or shopping.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    👤
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Account Support
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Help with your MICSHOP account and profile.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Center */}
            <div className="mt-6 rounded-3xl border border-blue-100 bg-blue-50 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                💡
              </div>

              <h3 className="mt-4 text-lg font-bold text-gray-900">
                Looking for a quick answer?
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Check our Help Center for frequently asked questions about
                orders, payments, delivery, returns, and accounts.
              </p>

              <Link
                href="/help"
                className="mt-5 inline-flex rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Visit Help Center
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8">
            {submitted ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl">
                  ✓
                </div>

                <h2 className="mt-6 text-2xl font-bold text-gray-900">
                  Message received
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-600">
                  Thank you for contacting MICSHOP. Your message has been
                  received successfully.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Send us a message
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Fill in the form below and tell us how we can help.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-5"
                >
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Full Name
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Subject
                    </label>

                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What can we help you with?"
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Write your message here..."
                      className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:ring-offset-2"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Ready to continue shopping?
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Explore our products and find something you&apos;ll love.
          </p>

          <Link
            href="/products"
            className="mt-5 inline-flex rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Browse Products
          </Link>
        </div>
      </section>
    </main>
  );
}