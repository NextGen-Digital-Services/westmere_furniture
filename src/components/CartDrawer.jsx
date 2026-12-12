import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/format';

export function CartDrawer() {
  const { settings } = useStore();
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    subtotal,
    discount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    freeShippingProgress,
    amountToFreeShipping
  } = useCart();
  const { notify } = useToast();
  const [couponInput, setCouponInput] = useState('');

  const handleCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    notify(res.message, res.ok ? 'success' : 'error');
    if (res.ok) setCouponInput('');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="drawer-backdrop"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="drawer-panel"
            aria-label="Shopping cart drawer"
          >
            <div
              style={{
                padding: '1.15rem 1.35rem',
                borderBottom: '1px solid var(--border-hairline)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <span className="eyebrow">Your Selection</span>
                <h2 style={{ fontSize: '1.5rem' }}>Shopping Cart</h2>
              </div>
              <button
                type="button"
                className="btn--icon"
                aria-label="Close cart"
                onClick={() => setIsCartOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div style={{ padding: '0.85rem 1.35rem', backgroundColor: 'var(--linen)' }}>
              <p style={{ fontSize: '0.82rem', marginBottom: '0.45rem' }}>
                {amountToFreeShipping === 0
                  ? 'Complimentary white-glove delivery unlocked.'
                  : `Add ${formatCurrency(amountToFreeShipping, settings.currency)} more for complimentary delivery.`}
              </p>
              <div style={{ height: '5px', backgroundColor: 'rgba(58,42,33,0.15)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${freeShippingProgress}%`,
                    backgroundColor: 'var(--olive)',
                    transition: 'width 0.35s ease'
                  }}
                />
              </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1.15rem 1.35rem' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', paddingBlock: '3.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <ShoppingBag size={34} color="var(--stone)" />
                  <p style={{ color: 'var(--stone)' }}>Your cart is currently empty.</p>
                  <Link
                    to="/shop"
                    className="btn btn--primary btn--sm"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cartItems.map((item) => (
                    <div
                      key={`${item.productId}-${item.variant}`}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '76px 1fr',
                        gap: '0.9rem',
                        paddingBottom: '1rem',
                        borderBottom: '1px solid var(--border-hairline)'
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: 76, height: 76, objectFit: 'cover', backgroundColor: 'var(--linen)' }}
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={() => setIsCartOpen(false)}
                            style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', fontWeight: 500 }}
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeFromCart(item.productId, item.variant)}
                            style={{ background: 'transparent', border: 0, cursor: 'pointer', color: 'var(--stone)' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--stone)' }}>{item.variant}</span>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border-strong)' }}>
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQty(item.productId, item.variant, item.qty - 1)}
                              style={{ minWidth: 32, minHeight: 32, background: 'transparent', border: 0, cursor: 'pointer' }}
                            >
                              <Minus size={13} />
                            </button>
                            <span style={{ paddingInline: '0.6rem', fontSize: '0.86rem' }}>{item.qty}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQty(item.productId, item.variant, item.qty + 1)}
                              style={{ minWidth: 32, minHeight: 32, background: 'transparent', border: 0, cursor: 'pointer' }}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <strong>{formatCurrency(item.price * item.qty, settings.currency)}</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div
                style={{
                  padding: '1.15rem 1.35rem',
                  borderTop: '1px solid var(--border-hairline)',
                  backgroundColor: 'var(--parchment)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <form onSubmit={handleCoupon} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    className="input"
                    placeholder="Coupon (e.g. ATELIER10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    aria-label="Coupon code"
                  />
                  <button type="submit" className="btn btn--outline btn--sm">
                    Apply
                  </button>
                </form>

                {appliedCoupon && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--olive)' }}>
                    <span>
                      Coupon <strong>{appliedCoupon.code}</strong> (-{formatCurrency(discount, settings.currency)})
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      style={{ background: 'transparent', border: 0, color: 'var(--danger)', cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem' }}>
                  <span>Subtotal</span>
                  <strong>{formatCurrency(subtotal, settings.currency)}</strong>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                  <Link
                    to="/cart"
                    className="btn btn--outline"
                    onClick={() => setIsCartOpen(false)}
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/checkout"
                    className="btn btn--primary"
                    onClick={() => setIsCartOpen(false)}
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
