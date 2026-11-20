import Link from "next/link";

const sections = [
  {
    title: "1. Introduction",
    content: [
      "Welcome to MICSHOP. These Terms & Conditions describe the general rules for using the MICSHOP ecommerce platform.",
      "By accessing or using the website, you agree to use the platform responsibly and in accordance with these terms.",
    ],
  },
  {
    title: "2. Using MICSHOP",
    content: [
      "You may browse products, add products to your cart, use the wishlist, and place orders through the available shopping features.",
      "You agree not to misuse the website, interfere with its operation, attempt unauthorized access, or use the platform for unlawful purposes.",
    ],
  },
  {
    title: "3. Products and Information",
    content: [
      "MICSHOP aims to provide accurate product names, descriptions, prices, images, stock information, and other product details.",
      "Product information may change as products, prices, availability, and promotions are updated.",
      "Product images and descriptions may be updated to reflect the actual products and available variations.",
    ],
  },
  {
    title: "4. Prices and Promotions",
    content: [
      "Prices displayed on MICSHOP are shown in Tanzanian Shillings (TZS) where applicable.",
      "Promotional prices, discounts, and special offers may be available for a limited period and may change or end without prior notice.",
      "The final amount payable for an order will be determined during the checkout process based on the products and applicable charges.",
    ],
  },
  {
    title: "5. Shopping Cart",
    content: [
      "Adding a product to your shopping cart does not necessarily guarantee that the product will remain available until checkout.",
      "Product quantities may be limited by available stock.",
      "The shopping cart may be stored locally in your browser while using the frontend application. Future backend integration may synchronize cart information with your MICSHOP account.",
    ],
  },
  {
    title: "6. Orders",
    content: [
      "When you place an order, you provide information required to process and deliver that order.",
      "An order may be subject to availability, payment confirmation, delivery requirements, and other applicable conditions.",
      "MICSHOP may need to contact you if additional information is required to process an order.",
    ],
  },
  {
    title: "7. Guest Checkout and Accounts",
    content: [
      "MICSHOP allows customers to place orders without creating an account.",
      "Creating an account is optional and may provide additional features such as order history, profile management, wishlist synchronization, saved information, and faster checkout.",
      "You are responsible for maintaining the confidentiality of your account credentials if you choose to create an account.",
    ],
  },
  {
    title: "8. Payments",
    content: [
      "MICSHOP may provide multiple payment options depending on the payment services integrated into the platform.",
      "Payment processing may be handled by third-party payment providers. Their terms and conditions may also apply to transactions processed through their services.",
    ],
  },
  {
    title: "9. Delivery",
    content: [
      "Delivery arrangements, delivery areas, costs, and estimated delivery times may depend on the delivery services available for a particular order.",
      "Delivery estimates are not necessarily guarantees and may be affected by circumstances outside the platform's direct control.",
    ],
  },
  {
    title: "10. Returns and Refunds",
    content: [
      "Returns, exchanges, cancellations, and refunds may be subject to the return and refund rules applicable to MICSHOP and the particular product.",
      "Customers should contact MICSHOP support if they experience a problem with a product or order.",
    ],
  },
  {
    title: "11. Intellectual Property",
    content: [
      "The MICSHOP name, branding, website design, original content, and other platform materials may be protected by applicable intellectual property laws.",
      "You may not reproduce, distribute, modify, or use protected MICSHOP content without appropriate authorization, except where permitted by applicable law.",
    ],
  },
  {
    title: "12. Website Availability",
    content: [
      "MICSHOP aims to keep the platform available and functional, but uninterrupted availability cannot always be guaranteed.",
      "The website may occasionally be unavailable because of maintenance, updates, technical problems, infrastructure issues, or other circumstances.",
    ],
  },
  {
    title: "13. Changes to These Terms",
    content: [
      "These Terms & Conditions may be updated as MICSHOP develops new features, services, payment methods, delivery options, and backend systems.",
      "Updated terms will be published on this page.",
    ],
  },
  {
    title: "14. Contact and Support",
    content: [
      "If you have questions about these terms, an order, a product, or your shopping experience, you can contact MICSHOP through the support page.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="/"
            className="text-sm font-medium text-blue-100 transition hover:text-white"
          >
            ← Back to Home
          </Link>

          <div className="mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl">
            📄
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100">
            Please review the general terms that apply when using the MICSHOP
            ecommerce platform.
          </p>

          <p className="mt-5 text-sm text-blue-200">
            Last updated: October 2026
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900">
              Before you shop
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-700">
              These terms provide a general framework for using MICSHOP.
              Specific policies for payments, delivery, returns, refunds, and
              other services may be updated as those services are implemented
              and connected to the platform.
            </p>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-5">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-xl font-bold text-gray-900">
                {section.title}
              </h2>

              <div className="mt-4 space-y-4">
                {section.content.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-7 text-gray-600"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gray-900 px-6 py-10 text-center text-white sm:px-10">
          <h2 className="text-2xl font-bold">
            Have a question?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-300">
            If you need clarification about these terms or your MICSHOP
            order, our support page is available to help.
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