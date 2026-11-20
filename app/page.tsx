import Link from "next/link";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoBanner from "@/components/home/PromoBanner";
import NewArrivals from "@/components/home/NewArrivals";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <div>

      {/* Hero */}
      <section className="bg-gray-50">
        <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">

          {/* Text */}
          <div>
            <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Welcome to MICSHOP
            </span>

            <h1 className="mt-6 max-w-2xl text-5xl font-bold tracking-tight text-gray-950 sm:text-6xl">
              Everything you need,
              <span className="block text-blue-600">
                all in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Discover quality products, great prices and a simple shopping
              experience designed for you.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Shop Now
              </Link>

              <Link
                href="/categories"
                className="rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-100"
              >
                Explore Categories
              </Link>
            </div>

            <div className="mt-10 flex gap-8 text-sm text-gray-600">
              <div>
                <p className="font-bold text-gray-950">1000+</p>
                <p>Products</p>
              </div>

              <div>
                <p className="font-bold text-gray-950">Secure</p>
                <p>Payments</p>
              </div>

              <div>
                <p className="font-bold text-gray-950">Fast</p>
                <p>Delivery</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="flex aspect-square items-center justify-center rounded-3xl bg-gray-200 shadow-inner">
              <div className="text-center">
                <div className="text-8xl">🛍️</div>

                <p className="mt-6 text-xl font-semibold text-gray-700">
                  Your shopping journey starts here
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

    
      {/* Benefits */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="text-center">
            <div className="text-3xl">🚚</div>
            <h3 className="mt-3 font-semibold text-gray-900">
              Fast Delivery
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Get your products delivered quickly.
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl">🔒</div>
            <h3 className="mt-3 font-semibold text-gray-900">
              Secure Shopping
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Your information is protected.
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl">⭐</div>
            <h3 className="mt-3 font-semibold text-gray-900">
              Quality Products
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Shop products you can trust.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}

      <Categories />

      {/* Featured Products */} 
      
      <FeaturedProducts />

      {/* Promo Banner */}

      <PromoBanner />

      {/* New Arrivals */}

        <NewArrivals />

        {/* Why Choose MICSHOP */}

          <WhyChooseUs />

          {/* Newsletter */} 
          
          <Newsletter />

    </div>
  );
}

