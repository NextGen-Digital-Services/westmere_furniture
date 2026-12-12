import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/format';

export function CartPage() {
  const { settings } = useStore();
  const {
    cartItems,
    updateQty,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    freeShippingProgress,
    amountToFreeShipping
  } = useCart();
  const { notify } = useToast();
  const [couponInput, setCouponInput] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    notify(res.message, res.ok ? 'success' : 'error');
    if (res.ok) setCouponInput('');
  };

  return (
    <>
      <Helmet>
        <title>Shopping Cart — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: 'clamp(2rem, 3.5vw, 3rem)' }}>
        <div className="container">
          <span className="eyebrow">Your Bag</span>
          <h1 className="display-title" style={{ marginTop: '0.35rem' }}>
            Shopping <em>Cart</em>
          </h1>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="surface-card" style={{ padding: '3.5rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <ShoppingBag size={36} color="var(--stone)" />
              <h2 style={{ fontSize: '1.65rem' }}>Your cart is empty</h2>
              <p style={{ color: 'var(--stone)' }}>Explore our architectural timber and upholstery pieces.</p>
              <Link to="/shop" className="btn btn--primary">
                Explore Shop
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="surface-card" style={{ padding: '1rem' }}>
                  <p style={{ fontSize: '0.88rem', marginBottom: '0.5rem' }}>
                    {amountToFreeShipping === 0
                      ? 'Complimentary white-glove delivery unlocked.'
                      : `Add ${formatCurrency(amountToFreeShipping, settings.currency)} more for complimentary delivery.`}
                  </p>
                  <div style={{ height: 6, backgroundColor: 'var(--linen)' }}>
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

                {cartItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.variant}`}
                    className="surface-card"
                    style={{
                      padding: '1rem',
                      display: 'grid',
                      gridTemplateColumns: '96px 1fr',
                      gap: '1rem',
                      alignItems: 'center'
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 96, height: 84, objectFit: 'cover', backgroundColor: 'var(--linen)' }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <Link to={`/product/${item.slug}`} style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => removeFromCart(item.productId, item.variant)}
                          style={{ background: 'transparent', border: 0, cursor: 'pointer', color: 'var(--stone)' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <span style={{ fontSize: '0.82rem', color: 'var(--stone)' }}>{item.variant}</span>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.35rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border-strong)' }}>
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQty(item.productId, item.variant, item.qty - 1)}
                            style={{ width: 34, height: 34, background: 'transparent', border: 0, cursor: 'pointer' }}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{ paddingInline: '0.75rem' }}>{item.qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQty(item.productId, item.variant, item.qty + 1)}
                            style={{ width: 34, height: 34, background: 'transparent', border: 0, cursor: 'pointer' }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <strong>{formatCurrency(item.price * item.qty, settings.currency)}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="surface-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h2 style={{ fontSize: '1.6rem' }}>Order Summary</h2>

                <form onSubmit={handleApply} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    className="input"
                    placeholder="Coupon code (e.g. ATELIER10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn--outline btn--sm">
                    Apply
                  </button>
                </form>

                {appliedCoupon && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: 'var(--olive)' }}>
                    <span>Applied: {appliedCoupon.code}</span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      style={{ background: 'transparent', border: 0, color: 'var(--danger)', cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', borderTop: '1px solid var(--border-hairline)', paddingTop: '1rem', fontSize: '0.94rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--stone)' }}>Subtotal</span>
                    <span>{formatCurrency(subtotal, settings.currency)}</span>
                  </div>
                  {discount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--olive)' }}>
                      <span>Discount</span>
                      <span>-{formatCurrency(discount, settings.currency)}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--stone)' }}>Shipping</span>
                    <span>{shipping === 0 ? 'Complimentary' : formatCurrency(shipping, settings.currency)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--stone)' }}>Estimated Tax ({settings.gstPercent}%)</span>
                    <span>{formatCurrency(tax, settings.currency)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-hairline)', paddingTop: '0.75rem', fontSize: '1.12rem' }}>
                    <strong>Total</strong>
                    <strong>{formatCurrency(total, settings.currency)}</strong>
                  </div>
                </div>

                <Link to="/checkout" className="btn btn--primary" style={{ width: '100%' }}>
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
