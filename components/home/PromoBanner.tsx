import Link from "next/link";

import { products, formatPrice } from "@/data/products";

export default function PromoBanner() {
  /*
   * Find the product with the biggest discount.
   * This keeps the promotion connected to our
   * central product data.
   */
  const featuredOffer = products.reduce((best, product) => {
    const bestDiscount =
      ((best.oldPrice - best.price) / best.oldPrice) * 100;

    const currentDiscount =
      ((product.oldPrice - product.price) / product.oldPrice) * 100;

    return currentDiscount > bestDiscount ? product : best;
  });

  const discount = Math.round(
    ((featuredOffer.oldPrice - featuredOffer.price) /
      featuredOffer.oldPrice) *
      100,
  );

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gray-950 px-6 py-14 sm:px-10 lg:px-16">
          {/* =====================================================
              DECORATIVE CIRCLES
          ====================================================== */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20" />

          <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-blue-500/10" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            {/* =================================================
                TEXT
            ================================================== */}
            <div>
              <span className="inline-flex rounded-full bg-blue-600/20 px-4 py-2 text-sm font-semibold text-blue-400">
                Special Offer
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Upgrade your lifestyle with great deals.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-gray-400">
                Discover selected products at special prices.
                Shop your favorites today and enjoy a better
                shopping experience.
              </p>

              {/* Featured Product */}
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-3xl">
                  {featuredOffer.image}
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    {featuredOffer.name}
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    Now {formatPrice(featuredOffer.price)}
                  </p>
                </div>
              </div>

              {/* Shop Deals */}
              <div className="mt-8">
                <Link
                  href={`/products/${featuredOffer.id}`}
                  className="inline-flex rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Shop This Deal
                </Link>
              </div>
            </div>

            {/* =================================================
                OFFER CARD
            ================================================== */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
                <div className="text-center">
                  <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                    Limited Offer
                  </p>

                  {/* Discount */}
                  <div className="mt-4 text-7xl font-black text-blue-600">
                    {discount}%
                  </div>

                  <p className="mt-2 text-lg font-semibold text-gray-900">
                    OFF
                  </p>

                  {/* Product */}
                  <div className="mt-5">
                    <div className="text-6xl">
                      {featuredOffer.image}
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-gray-900">
                      {featuredOffer.name}
                    </h3>

                    <div className="mt-2 flex items-center justify-center gap-2">
                      <span className="font-bold text-gray-900">
                        {formatPrice(featuredOffer.price)}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        {formatPrice(featuredOffer.oldPrice)}
                      </span>
                    </div>
                  </div>

                  <div className="mx-auto mt-6 h-px w-full bg-gray-200" />

                  <p className="mt-5 text-sm leading-6 text-gray-500">
                    Limited-time pricing on selected MICSHOP
                    products while stock lasts.
                  </p>

                  <Link
                    href={`/products/${featuredOffer.id}`}
                    className="mt-6 block rounded-xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
                  >
                    Explore This Offer
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}