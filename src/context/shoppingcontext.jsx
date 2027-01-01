import { useCallback, useEffect, useMemo, useState } from 'react';
import { ShoppingContext } from './shoppingcontextvalue';
import useAuth from './useAuth';

// Safely retrieve saved shopping data.
const getSavedData = (key) => {
  if (!key) return [];

  try {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : [];
  } catch (error) {
    console.error(`Unable to load ${key}:`, error);
    return [];
  }
};

// Main shopping provider.
export const ShoppingProvider = ({ children }) => {
  const { customer, isCheckingAuth } = useAuth();

  const ownerKey = isCheckingAuth
    ? null
    : customer?.id
      ? `customer-${customer.id}`
      : 'guest';

  return (
    <ShoppingStateProvider key={ownerKey || 'loading'} ownerKey={ownerKey}>
      {children}
    </ShoppingStateProvider>
  );
};

// Account-specific shopping state.
const ShoppingStateProvider = ({ children, ownerKey }) => {
  const cartStorageKey = ownerKey ? `flow-luxe-cart:${ownerKey}` : null;

  const wishlistStorageKey = ownerKey ? `flow-luxe-wishlist:${ownerKey}` : null;

  const [cart, setCart] = useState(() => getSavedData(cartStorageKey));
  const [wishlist, setWishlist] = useState(() =>
    getSavedData(wishlistStorageKey)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart for the current account.
  useEffect(() => {
    if (!cartStorageKey) return;

    try {
      localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    } catch (error) {
      console.error('Unable to save cart:', error);
    }
  }, [cart, cartStorageKey]);

  // Save wishlist for the current account.
  useEffect(() => {
    if (!wishlistStorageKey) return;

    try {
      localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlist));
    } catch (error) {
      console.error('Unable to save wishlist:', error);
    }
  }, [wishlist, wishlistStorageKey]);

  // Add a product to the cart.
  const addToCart = useCallback((product, size, quantity = 1) => {
    if (!product?.id || !size || quantity < 1) return;

    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id && item.size === size
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...previousCart, { ...product, size, quantity }];
    });

    setIsCartOpen(true);
  }, []);

  // Remove a product from the cart.
  const removeFromCart = useCallback((productId, size) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => !(item.id === productId && item.size === size)
      )
    );
  }, []);

  // Update product quantity.
  const updateCartQuantity = useCallback((productId, size, quantity) => {
    if (quantity < 1) return;

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  }, []);

  // Clear the cart.
  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Add or remove a product from the wishlist.
  const toggleWishlist = useCallback((product) => {
    if (!product?.id) return;

    setWishlist((previousWishlist) => {
      const alreadySaved = previousWishlist.some(
        (item) => item.id === product.id
      );

      return alreadySaved
        ? previousWishlist.filter((item) => item.id !== product.id)
        : [...previousWishlist, product];
    });
  }, []);

  // Check whether a product is saved.
  const isInWishlist = useCallback(
    (productId) => wishlist.some((item) => item.id === productId),
    [wishlist]
  );

  // Remove a product from the wishlist.
  const removeFromWishlist = useCallback((productId) => {
    setWishlist((previousWishlist) =>
      previousWishlist.filter((item) => item.id !== productId)
    );
  }, []);

  // Calculate cart quantity and total.
  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartTotal,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      removeFromWishlist,
    }),
    [
      cart,
      wishlist,
      cartCount,
      cartTotal,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      removeFromWishlist,
    ]
  );

  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  );
};
