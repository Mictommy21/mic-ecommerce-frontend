export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  stock: number;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 85000,
    oldPrice: 110000,
    rating: 4.8,
    reviews: 124,
    stock: 15,
    image: "🎧",
    description:
      "Enjoy clear sound and comfortable listening with these wireless headphones. Perfect for music, calls, studying, and everyday use.",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    category: "Accessories",
    price: 125000,
    oldPrice: 160000,
    rating: 4.7,
    reviews: 89,
    stock: 8,
    image: "⌚",
    description:
      "A modern smart watch with useful features for your everyday lifestyle, fitness tracking, notifications, and more.",
  },
  {
    id: 3,
    name: "Premium Backpack",
    category: "Fashion",
    price: 65000,
    oldPrice: 85000,
    rating: 4.6,
    reviews: 76,
    stock: 20,
    image: "🎒",
    description:
      "A durable and stylish backpack suitable for school, work, travel, and everyday activities.",
  },
  {
    id: 4,
    name: "Running Sneakers",
    category: "Sports",
    price: 95000,
    oldPrice: 125000,
    rating: 4.9,
    reviews: 156,
    stock: 12,
    image: "👟",
    description:
      "Comfortable running sneakers designed to provide support and comfort during workouts, running, and everyday activities.",
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 75000,
    oldPrice: 95000,
    rating: 4.7,
    reviews: 32,
    stock: 10,
    image: "🔊",
    description:
      "Portable Bluetooth speaker with clear sound and convenient wireless connectivity for home and outdoor use.",
  },
  {
    id: 6,
    name: "Classic Leather Watch",
    category: "Accessories",
    price: 145000,
    oldPrice: 175000,
    rating: 4.8,
    reviews: 41,
    stock: 6,
    image: "⌚",
    description:
      "A classic leather watch with an elegant design that works well for both casual and formal occasions.",
  },
  {
    id: 7,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 35000,
    oldPrice: 45000,
    rating: 4.5,
    reviews: 27,
    stock: 30,
    image: "👕",
    description:
      "A comfortable everyday T-shirt made for casual wear, available in a simple and modern style.",
  },
  {
    id: 8,
    name: "Modern Desk Lamp",
    category: "Home & Living",
    price: 55000,
    oldPrice: 70000,
    rating: 4.6,
    reviews: 19,
    stock: 14,
    image: "💡",
    description:
      "A modern desk lamp that provides practical lighting for studying, reading, working, and your home office.",
  },
  {
    id: 9,
    name: "Facial Skincare Set",
    category: "Beauty",
    price: 45000,
    oldPrice: 60000,
    rating: 4.7,
    reviews: 38,
    stock: 18,
    image: "✨",
    description:
      "A complete skincare set designed for everyday personal care, helping keep your skin clean, fresh, and moisturized.",
  },
  {
    id: 10,
    name: "Premium Perfume",
    category: "Beauty",
    price: 85000,
    oldPrice: 110000,
    rating: 4.8,
    reviews: 52,
    stock: 9,
    image: "🌸",
    description:
      "A premium fragrance with an elegant and long-lasting scent, perfect for everyday wear and special occasions.",
  },
];

export const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty",
  "Sports",
  "Accessories",
];

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-TZ").format(price) + " TZS";
};