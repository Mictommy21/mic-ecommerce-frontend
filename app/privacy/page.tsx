import Link from "next/link";

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "MICSHOP may collect information that you provide when using the website, such as your name, email address, phone number, delivery address, and information provided during checkout.",
      "When you create an account, additional profile information may be stored to provide account-related features.",
      "We may also collect information about shopping activity, such as products added to your cart, wishlist items, and orders.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "Information may be used to process orders, provide customer support, manage your account, and improve the shopping experience.",
      "Information may also be used to communicate with you about your orders, account activity, or support requests.",
    ],
  },
  {
    title: "3. Guest Checkout",
    content: [
      "MICSHOP allows customers to shop and place orders without creating an account.",
      "Guest checkout may still require information such as your name, contact details, and delivery address so that an order can be processed and delivered.",
    ],
  },
  {
    title: "4. Account Information",
    content: [
      "If you create a MICSHOP account, your account information may be used to provide features such as order history, profile management, wishlist synchronization, and faster checkout.",
      "You should keep your account credentials confidential and avoid sharing your password with others.",
    ],
  },
  {
    title: "5. Payments",
    content: [
      "MICSHOP may support different payment methods. Payment processing may be handled through external payment providers when those services are integrated.",
      "MICSHOP should only receive and store payment information that is necessary for the operation of the platform and permitted by the applicable payment integration.",
    ],
  },
  {
    title: "6. Cookies and Local Storage",
    content: [
      "The website may use browser technologies such as cookies or local storage to provide functionality and improve the shopping experience.",
      "For example, shopping cart and wishlist information may be stored locally in your browser while the frontend is operating.",
    ],
  },
  {
    title: "7. Data Security",
    content: [
      "MICSHOP is designed to use appropriate technical measures to help protect customer information.",
      "As the platform evolves, security features such as authenticated APIs, encrypted connections, secure authentication, and controlled access will be implemented as part of the backend architecture.",
    ],
  },
  {
    title: "8. Third-Party Services",
    content: [
      "Some MICSHOP features may depend on third-party services, such as payment providers, delivery services, authentication services, or other infrastructure providers.",
      "When such services are integrated, information may be shared with them only as necessary to provide the relevant service and subject to their applicable terms and privacy practices.",
    ],
  },
  {
    title: "9. Data Retention",
    content: [
      "Information should be retained only for as long as reasonably necessary for the purposes for which it was collected, including order processing, customer support, account management, security, and legal or regulatory requirements where applicable.",
    ],
  },
  {
    title: "10. Your Choices",
    content: [
      "You may choose to shop using guest checkout instead of creating an account.",
      "Registered customers may be able to update their profile information through their account features.",
      "If you have questions about information associated with your account or an order, you can contact MICSHOP support.",
    ],
  },
  {
    title: "11. Changes to This Policy",
    content: [
      "This Privacy Policy may be updated as MICSHOP adds new features, services, integrations, and security measures.",
      "When important changes are made, the updated version should be published on this page.",
    ],
  },
];

export default function PrivacyPage() {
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
            🔒
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100">
            Learn how MICSHOP is designed to handle information when you use
            our ecommerce platform.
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
              Your privacy matters
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-700">
              This page explains, at a general level, how MICSHOP may collect,
              use, and protect information as the platform provides ecommerce
              services. The exact data practices may change as backend
              services and third-party integrations are implemented.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Sections */}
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

      {/* Support CTA */}
      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gray-900 px-6 py-10 text-center text-white sm:px-10">
          <h2 className="text-2xl font-bold">
            Have questions about privacy?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-300">
            If you have a question about your account, order information, or
            how MICSHOP handles information, contact our support team.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Contact Us
            </Link>

            <Link
              href="/help"
              className="rounded-xl border border-gray-700 bg-gray-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
            >
              Help Center
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}