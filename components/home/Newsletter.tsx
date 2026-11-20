"use client";

import { FormEvent, useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      return;
    }

    setSubmitted(true);
    setEmail("");
  }

  function handleSubscribeAnother() {
    setSubmitted(false);
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-14 sm:px-10 lg:px-16">
          {/* =====================================================
              DECORATIVE ELEMENTS
          ====================================================== */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

          <div className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-white/5" />

          <div className="relative mx-auto max-w-3xl text-center">
            {/* Badge */}
            <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white">
              Stay in the loop
            </span>

            {/* Heading */}
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get the latest deals and updates
            </h2>

            {/* Description */}
            <p className="mt-4 text-base leading-7 text-blue-100">
              Subscribe to our newsletter and be the first to
              know about new products, special offers and
              exclusive deals.
            </p>

            {/* =================================================
                SUBSCRIPTION FORM
            ================================================== */}
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <label
                  htmlFor="newsletter-email"
                  className="sr-only"
                >
                  Email address
                </label>

                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  placeholder="Enter your email address"
                  required
                  autoComplete="email"
                  className="min-h-12 flex-1 rounded-full border border-white/20 bg-white px-5 text-sm text-gray-900 outline-none placeholder:text-gray-400 transition focus:ring-2 focus:ring-white"
                />

                <button
                  type="submit"
                  disabled={!email.trim()}
                  className="min-h-12 rounded-full bg-gray-950 px-7 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-400"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              /* =================================================
                  SUCCESS MESSAGE
              ================================================== */
              <div className="mx-auto mt-8 max-w-xl">
                <div className="rounded-2xl bg-white px-6 py-5 shadow-lg">
                  <div className="text-2xl">✓</div>

                  <h3 className="mt-2 font-semibold text-gray-900">
                    You're subscribed!
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Thank you for subscribing to MICSHOP.
                  </p>

                  <button
                    type="button"
                    onClick={handleSubscribeAnother}
                    className="mt-4 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    Subscribe another email
                  </button>
                </div>
              </div>
            )}

            {/* Privacy Message */}
            <p className="mt-4 text-xs text-blue-100">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}