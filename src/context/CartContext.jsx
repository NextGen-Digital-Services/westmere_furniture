import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../data/dataService';
import { useStore } from './StoreContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { products, coupons, settings } = useStore();
  const [cartItems, setCartItems] = useLocalStorage(STORAGE_KEYS.CART, []);
  const [wishlistIds, setWishlistIds] = useLocalStorage(STORAGE_KEYS.WISHLIST, []);
  const [recentlyViewedIds, setRecentlyViewedIds] = useLocalStorage(
    STORAGE_KEYS.RECENTLY_VIEWED,
    []
  );
  const [appliedCouponCode, setAppliedCouponCode] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = useCallback(
    (product, qty = 1, variant = '') => {
      const unitPrice = product.salePrice || product.price;
      const chosenVariant =
        variant ||
        [product.colours?.[0], product.materials?.[0]].filter(Boolean).join(' / ') ||
        'Standard Finish';

      setCartItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && i.variant === chosenVariant
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            qty: Math.min(product.stock || 99, updated[idx].qty + qty)
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            sku: product.sku,
            slug: product.slug,
            price: unitPrice,
            qty,
            variant: chosenVariant,
            image: product.images?.[0] || ''
          }
        ];
      });
    },
    [setCartItems]
  );

  const updateQty = useCallback(
    (productId, variant, qty) => {
      if (qty <= 0) {
        setCartItems((prev) =>
          prev.filter((i) => !(i.productId === productId && i.variant === variant))
        );
        return;
      }
      setCartItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.variant === variant ? { ...i, qty } : i
        )
      );
    },
    [setCartItems]
  );

  const removeFromCart = useCallback(
    (productId, variant) => {
      setCartItems((prev) =>
        prev.filter((i) => !(i.productId === productId && i.variant === variant))
      );
    },
    [setCartItems]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedCouponCode('');
  }, [setCartItems]);

  const toggleWishlist = useCallback(
    (productId) => {
      setWishlistIds((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [...prev, productId]
      );
    },
    [setWishlistIds]
  );

  const recordRecentlyViewed = useCallback(
    (productId) => {
      setRecentlyViewedIds((prev) => {
        const filtered = prev.filter((id) => id !== productId);
        return [productId, ...filtered].slice(0, 6);
      });
    },
    [setRecentlyViewedIds]
  );

  // Sync live product pricing where possible
  const hydratedCart = useMemo(() => {
    return cartItems.map((item) => {
      const live = products.find((p) => p.id === item.productId);
      if (!live) return item;
      return {
        ...item,
        price: live.salePrice || live.price,
        name: live.name,
        maxStock: live.stock
      };
    });
  }, [cartItems, products]);

  const subtotal = useMemo(
    () => hydratedCart.reduce((acc, item) => acc + item.price * item.qty, 0),
    [hydratedCart]
  );

  const activeCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const found = coupons.find(
      (c) => c.code.toUpperCase() === appliedCouponCode.toUpperCase() && c.active
    );
    if (!found) return null;
    if (found.expiry && new Date(found.expiry) < new Date()) return null;
    if (subtotal < (found.minOrder || 0)) return null;
    return found;
  }, [appliedCouponCode, coupons, subtotal]);

  const applyCoupon = useCallback(
    (rawCode) => {
      const code = String(rawCode || '').trim().toUpperCase();
      if (!code) return { ok: false, message: 'Enter a coupon code.' };
      const found = coupons.find((c) => c.code.toUpperCase() === code && c.active);
      if (!found) return { ok: false, message: 'Coupon code is invalid or inactive.' };
      if (found.expiry && new Date(found.expiry) < new Date()) {
        return { ok: false, message: 'This coupon has expired.' };
      }
      if (subtotal < (found.minOrder || 0)) {
        return {
          ok: false,
          message: `Minimum order of ${found.minOrder} required for ${found.code}.`
        };
      }
      setAppliedCouponCode(found.code);
      return { ok: true, message: `Coupon ${found.code} applied.` };
    },
    [coupons, subtotal]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode('');
  }, []);

  const discount = useMemo(() => {
    if (!activeCoupon || subtotal === 0) return 0;
    if (activeCoupon.type === 'percent') {
      return Math.round((subtotal * activeCoupon.value) / 100);
    }
    return Math.min(subtotal, Number(activeCoupon.value) || 0);
  }, [activeCoupon, subtotal]);

  const freeThreshold = Number(settings.freeShippingThreshold) || 75000;
  const baseShipping = Number(settings.shippingFee) || 2500;
  const taxableAmount = Math.max(0, subtotal - discount);
  const shipping =
    subtotal === 0 ? 0 : taxableAmount >= freeThreshold ? 0 : baseShipping;
  const taxPercent = Number(settings.gstPercent) || 0;
  const tax = Math.round((taxableAmount * taxPercent) / 100);
  const total = taxableAmount + shipping + tax;
  const freeShippingProgress = Math.min(100, Math.round((taxableAmount / freeThreshold) * 100));
  const amountToFreeShipping = Math.max(0, freeThreshold - taxableAmount);
  const itemCount = hydratedCart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems: hydratedCart,
        itemCount,
        wishlistIds,
        recentlyViewedIds,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        recordRecentlyViewed,
        appliedCoupon: activeCoupon,
        applyCoupon,
        removeCoupon,
        subtotal,
        discount,
        shipping,
        tax,
        total,
        freeThreshold,
        freeShippingProgress,
        amountToFreeShipping
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
