const benefits = [
  {
    icon: "🚚",
    title: "Fast & Reliable Delivery",
    description:
      "Get your orders delivered quickly and reliably, with updates throughout the delivery process.",
  },
  {
    icon: "🔒",
    title: "Secure Shopping",
    description:
      "Your account and personal information are protected with secure shopping technology.",
  },
  {
    icon: "💳",
    title: "Flexible Payments",
    description:
      "Enjoy a convenient checkout experience with secure and flexible payment options.",
  },
  {
    icon: "⭐",
    title: "Quality Products",
    description:
      "Shop carefully selected products designed to give you quality and value for your money.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =====================================================
            SECTION HEADER
        ====================================================== */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Why MICSHOP
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
            Shopping made simple
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            We are building MICSHOP around a simple idea: make
            online shopping convenient, secure and enjoyable.
          </p>
        </div>

        {/* =====================================================
            BENEFITS
        ====================================================== */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group rounded-2xl border border-gray-200 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition duration-300 group-hover:scale-110 group-hover:bg-blue-100">
                {benefit.icon}
              </div>

              {/* Title */}
              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-6 text-gray-500">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* =====================================================
            TRUST / BUSINESS STATS
        ====================================================== */}
        <div className="mt-12 grid overflow-hidden rounded-2xl border border-gray-200 bg-white sm:grid-cols-3">
          {/* Products */}
          <div className="border-b border-gray-200 px-6 py-8 text-center sm:border-b-0 sm:border-r">
            <p className="text-3xl font-bold text-gray-950">
              10+
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Products in our catalog
            </p>
          </div>

          {/* Availability */}
          <div className="border-b border-gray-200 px-6 py-8 text-center sm:border-b-0 sm:border-r">
            <p className="text-3xl font-bold text-gray-950">
              24/7
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Online shopping access
            </p>
          </div>

          {/* Customer */}
          <div className="px-6 py-8 text-center">
            <p className="text-3xl font-bold text-gray-950">
              100%
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Customer focused
            </p>
          </div>
        </div>

        {/* =====================================================
            TRUST MESSAGE
        ====================================================== */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500">
            More products, services and features will be added
            as MICSHOP grows.
          </p>
        </div>
      </div>
    </section>
  );
}