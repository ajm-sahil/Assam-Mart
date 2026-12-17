import { createContext, useContext, useEffect, useMemo, useState } from 'react';

/**
 * CartContext
 * Manages shopping cart state for the Assam Mart frontend prototype.
 * NOTE: Uses browser localStorage as temporary client-side persistence only;
 * no backend order processing or database persistence is connected yet.
 */
const CART_STORAGE_KEY = 'assam_mart_cart_v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [items]);

  const addToCart = (product, quantity = 1, variant = null, unitPrice = null) => {
    if (!product || !product.id) return;
    const safeQty = Math.max(1, Number(quantity) || 1);
    const chosenVariant =
      variant || (product.variants && product.variants.length > 0 ? product.variants[0] : null);
    const resolvedPrice =
      unitPrice ??
      (chosenVariant && product.variantPrices && product.variantPrices[chosenVariant]
        ? product.variantPrices[chosenVariant]
        : product.price);
    const cartKey = chosenVariant ? `${product.id}::${chosenVariant}` : product.id;

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => (item.cartKey || item.id) === cartKey
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + safeQty, price: resolvedPrice }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          category: product.category,
          variant: chosenVariant,
          price: resolvedPrice,
          originalPrice: product.originalPrice ?? null,
          image: product.image || null,
          artType: product.artType || null,
          origin: product.origin || null,
          quantity: safeQty,
        },
      ];
    });
  };

  const removeFromCart = (itemKey) => {
    setItems((prev) =>
      prev.filter((item) => (item.cartKey || item.id) !== itemKey)
    );
  };

  const updateQuantity = (itemKey, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (Number.isNaN(qty) || qty <= 0) {
      removeFromCart(itemKey);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        (item.cartKey || item.id) === itemKey
          ? { ...item, quantity: qty }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [items, cartCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
