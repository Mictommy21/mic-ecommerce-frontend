import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* =====================================================
            MAIN FOOTER
        ====================================================== */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* ===================================================
              BRAND
          ==================================================== */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center text-2xl font-extrabold tracking-tight text-white"
            >
              MIC
              <span className="text-blue-500">SHOP</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
              Discover quality products and enjoy a simple,
              secure and convenient online shopping experience
              with MICSHOP.
            </p>

            {/* Social placeholders */}
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm text-gray-400">
                f
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm text-gray-400">
                X
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm text-gray-400">
                in
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm text-gray-400">
                ◎
              </span>
            </div>
          </div>

          {/* ===================================================
              SHOP
          ==================================================== */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Shop
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-white"
                >
                  All Products
                </Link>
              </li>

              <li>
                <Link
                  href="/products?sort=newest"
                  className="transition hover:text-white"
                >
                  New Arrivals
                </Link>
              </li>

              <li>
                <Link
                  href="/products"
                  className="transition hover:text-white"
                >
                  Special Offers
                </Link>
              </li>

              <li>
                <Link
                  href="/wishlist"
                  className="transition hover:text-white"
                >
                  Wishlist
                </Link>
              </li>

              <li>
                <Link
                  href="/cart"
                  className="transition hover:text-white"
                >
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* ===================================================
              ACCOUNT
          ==================================================== */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Account
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/login"
                  className="transition hover:text-white"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  href="/register"
                  className="transition hover:text-white"
                >
                  Create Account
                </Link>
              </li>

              <li>
                <Link
                  href="/account/orders"
                  className="transition hover:text-white"
                >
                  My Orders
                </Link>
              </li>

              <li>
                <Link
                  href="/profile"
                  className="transition hover:text-white"
                >
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* ===================================================
              SUPPORT
          ==================================================== */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Support
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/help"
                  className="transition hover:text-white"
                >
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-white"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="transition hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="transition hover:text-white"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* =====================================================
            CONTACT / TRUST BAR
        ====================================================== */}
        <div className="mt-12 grid gap-4 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Customer Support
            </p>

            <p className="mt-1 text-sm text-gray-300">
              We're here to help
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Secure Shopping
            </p>

            <p className="mt-1 text-sm text-gray-300">
              Safe and secure checkout
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Delivery
            </p>

            <p className="mt-1 text-sm text-gray-300">
              Reliable order delivery
            </p>
          </div>
        </div>

        {/* =====================================================
            BOTTOM
        ====================================================== */}
        <div className="mt-10 flex flex-col gap-3 border-t border-gray-800 pt-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-gray-500">
            © {currentYear} MICSHOP. All rights reserved.
          </p>

          <p className="text-xs text-gray-600">
            Built for a better shopping experience.
          </p>
        </div>
      </div>
    </footer>
  );
}