"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type WishlistProduct = {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
};

type WishlistContextType = {
  wishlistItems: WishlistProduct[];
  addToWishlist: (
    product: WishlistProduct,
  ) => void;
  removeFromWishlist: (productId: number) => void;
  toggleWishlist: (
    product: WishlistProduct,
  ) => void;
  isInWishlist: (productId: number) => boolean;
  wishlistCount: number;
  clearWishlist: () => void;
};

const WishlistContext = createContext<
  WishlistContextType | undefined
>(undefined);

const WISHLIST_STORAGE_KEY = "micshop_wishlist";

export function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [wishlistItems, setWishlistItems] = useState<
    WishlistProduct[]
  >([]);

  const [isLoaded, setIsLoaded] = useState(false);

  // Load wishlist from localStorage
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem(
        WISHLIST_STORAGE_KEY,
      );

      if (savedWishlist) {
        const parsedWishlist: WishlistProduct[] =
          JSON.parse(savedWishlist);

        setWishlistItems(parsedWishlist);
      }
    } catch (error) {
      console.error(
        "Failed to load wishlist:",
        error,
      );
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    try {
      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistItems),
      );
    } catch (error) {
      console.error(
        "Failed to save wishlist:",
        error,
      );
    }
  }, [wishlistItems, isLoaded]);

  const addToWishlist = (
    product: WishlistProduct,
  ) => {
    setWishlistItems((currentItems) => {
      const alreadyExists = currentItems.some(
        (item) => item.id === product.id,
      );

      if (alreadyExists) {
        return currentItems;
      }

      return [...currentItems, product];
    });
  };

  const removeFromWishlist = (
    productId: number,
  ) => {
    setWishlistItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== productId,
      ),
    );
  };

  const toggleWishlist = (
    product: WishlistProduct,
  ) => {
    setWishlistItems((currentItems) => {
      const alreadyExists = currentItems.some(
        (item) => item.id === product.id,
      );

      if (alreadyExists) {
        return currentItems.filter(
          (item) => item.id !== product.id,
        );
      }

      return [...currentItems, product];
    });
  };

  const isInWishlist = (productId: number) => {
    return wishlistItems.some(
      (item) => item.id === productId,
    );
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  const wishlistCount = useMemo(() => {
    return wishlistItems.length;
  }, [wishlistItems]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider",
    );
  }

  return context;
}