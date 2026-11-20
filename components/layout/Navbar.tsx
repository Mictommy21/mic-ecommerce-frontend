"use client";

import Link from "next/link";
import { useState } from "react";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { categories } from "@/data/products";

const categoryIcons: Record<string, string> = {
  Electronics: "📱",
  Fashion: "👕",
  "Home & Living": "🏠",
  Beauty: "✨",
  Sports: "⚽",
  Accessories: "👜",
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const closeMenu = () => {
    setMenuOpen(false);
    setCategoriesOpen(false);
  };

  const visibleCategories = categories.filter(
    (category) => category !== "All",
  );

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =====================================================
            MAIN NAVBAR
        ====================================================== */}
        <div className="flex h-16 items-center justify-between">
          {/* ===================================================
              LOGO
          ==================================================== */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center"
          >
            <span className="text-2xl font-extrabold tracking-tight text-blue-600">
              MIC
            </span>

            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              SHOP
            </span>
          </Link>

          {/* ===================================================
              DESKTOP NAVIGATION
          ==================================================== */}
          <div className="hidden items-center gap-8 md:flex">
            {/* Home */}
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 transition hover:text-blue-600"
            >
              Home
            </Link>

            {/* Products */}
            <Link
              href="/products"
              className="text-sm font-medium text-gray-700 transition hover:text-blue-600"
            >
              Products
            </Link>

            {/* Categories */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setCategoriesOpen((current) => !current)
                }
                className="flex items-center gap-1 text-sm font-medium text-gray-700 transition hover:text-blue-600"
              >
                Categories
                <span
                  className={`text-xs transition-transform ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {/* Categories Dropdown */}
              {categoriesOpen && (
                <div className="absolute left-1/2 top-full mt-3 w-64 -translate-x-1/2 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-xl">
                  <div className="px-3 py-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Shop by Category
                    </p>
                  </div>

                  {visibleCategories.map((category) => (
                    <Link
                      key={category}
                      href={`/products?category=${encodeURIComponent(
                        category,
                      )}`}
                      onClick={() => setCategoriesOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                    >
                      <span className="text-xl">
                        {categoryIcons[category] ?? "🛍️"}
                      </span>

                      <span>{category}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ===================================================
              DESKTOP ACTIONS
          ==================================================== */}
          <div className="hidden items-center gap-3 md:flex">
            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative flex h-10 items-center justify-center rounded-lg px-3 text-gray-700 transition hover:bg-gray-100 hover:text-red-500"
              aria-label="Wishlist"
            >
              <span className="text-xl">♡</span>

              {wishlistCount > 0 && (
                <span className="ml-1 text-xs font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex h-10 items-center justify-center rounded-lg px-3 text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
              aria-label="Shopping cart"
            >
              <span className="text-xl">🛒</span>

              {cartCount > 0 && (
                <span className="ml-1 text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Shop Now */}
            <Link
              href="/products"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Shop Now
            </Link>
          </div>

          {/* ===================================================
              MOBILE ACTIONS
          ==================================================== */}
          <div className="flex items-center gap-1 md:hidden">
            {/* Mobile Wishlist */}
            <Link
              href="/wishlist"
              className="flex h-10 items-center justify-center rounded-lg px-2 text-gray-700"
              aria-label="Wishlist"
            >
              <span className="text-xl">♡</span>

              {wishlistCount > 0 && (
                <span className="ml-0.5 text-xs font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Mobile Cart */}
            <Link
              href="/cart"
              className="flex h-10 items-center justify-center rounded-lg px-2 text-gray-700"
              aria-label="Shopping cart"
            >
              <span className="text-xl">🛒</span>

              {cartCount > 0 && (
                <span className="ml-0.5 text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span className="text-2xl">
                {menuOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>

        {/* =====================================================
            MOBILE MENU
        ====================================================== */}
        {menuOpen && (
          <div className="border-t border-gray-100 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {/* Home */}
              <Link
                href="/"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                🏠 Home
              </Link>

              {/* Products */}
              <Link
                href="/products"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                🛍️ Products
              </Link>

              {/* Categories Header */}
              <div className="mt-1">
                <button
                  type="button"
                  onClick={() =>
                    setCategoriesOpen((current) => !current)
                  }
                  className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  <span>📂 Categories</span>

                  <span
                    className={`text-xs transition-transform ${
                      categoriesOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {/* Mobile Categories */}
                {categoriesOpen && (
                  <div className="mt-1 rounded-xl bg-gray-50 p-2">
                    {visibleCategories.map((category) => (
                      <Link
                        key={category}
                        href={`/products?category=${encodeURIComponent(
                          category,
                        )}`}
                        onClick={closeMenu}
                        className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-gray-600 transition hover:bg-white hover:text-blue-600"
                      >
                        <span>
                          {categoryIcons[category] ?? "🛍️"}
                        </span>

                        <span>{category}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <span>♡ Wishlist</span>

                {wishlistCount > 0 && (
                  <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-600">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <span>🛒 Shopping Cart</span>

                {cartCount > 0 && (
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-600">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Shop Now */}
              <Link
                href="/products"
                onClick={closeMenu}
                className="mt-2 rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Shop Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}