import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/format';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { settings, createOrder } = useStore();
  const { currentUser } = useAuth();
  const {
    cartItems,
    subtotal,
    discount,
    appliedCoupon,
    shipping,
    tax,
    total,
    clearCart
  } = useCart();
  const { notify } = useToast();

  const defaultAddr = currentUser?.addresses?.[0];
  const [form, setForm] = useState({
    customerName: currentUser?.name || '',
    customerEmail: currentUser?.email || '',
    customerPhone: currentUser?.phone || '',
    address: defaultAddr?.line1 || '',
    city: defaultAddr?.city || '',
    pincode: defaultAddr?.pincode || '',
    deliveryMethod: 'White-Glove Installation',
    paymentMethod: 'UPI (Demo)'
  });
  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    return (
      <section className="section section--ivory">
        <div className="container" style={{ textAlign: 'center', maxWidth: '520px' }}>
          <h1 className="display-title">Your cart is empty</h1>
          <p style={{ color: 'var(--stone)', marginBlock: '1rem 1.5rem' }}>
            Select furniture pieces before proceeding to checkout.
          </p>
          <Link to="/shop" className="btn btn--primary">
            Return to Shop
          </Link>
        </div>
      </section>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.customerName.trim()) e.customerName = 'Full name is required.';
    if (!form.customerEmail.includes('@')) e.customerEmail = 'Valid email is required.';
    if (form.customerPhone.replace(/\D/g, '').length < 8) e.customerPhone = 'Valid phone is required.';
    if (!form.address.trim()) e.address = 'Street address is required.';
    if (!form.city.trim()) e.city = 'City is required.';
    if (!/^\d{5,6}$/.test(form.pincode.trim())) e.pincode = 'Enter a 5 or 6 digit pincode.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      notify('Please fix the highlighted checkout fields.', 'error');
      return;
    }

    const order = createOrder({
      ...form,
      items: cartItems.map((i) => ({
        productId: i.productId,
        name: i.name,
        sku: i.sku,
        price: i.price,
        qty: i.qty,
        variant: i.variant,
        image: i.image
      })),
      subtotal,
      discount,
      couponCode: appliedCoupon?.code || '',
      shipping,
      tax,
      total
    });

    clearCart();
    notify(`Demo order ${order.id} placed.`);
    navigate(`/order-success/${order.id}`);
  };

  return (
    <>
      <Helmet>
        <title>Checkout (Demo) — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '2.25rem' }}>
        <div className="container">
          <span className="eyebrow">Simulated Checkout</span>
          <h1 className="display-title" style={{ marginTop: '0.35rem' }}>
            Delivery & <em>Confirmation</em>
          </h1>
        </div>
      </section>

      <section className="section section--ivory">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.25rem',
            alignItems: 'start'
          }}
        >
          <form onSubmit={handleSubmit} className="surface-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <h2 style={{ fontSize: '1.55rem' }}>1. Delivery Address</h2>

            <div className="field">
              <label className="field__label">Full Name</label>
              <input
                className="input"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              />
              {errors.customerName && <span className="field__error">{errors.customerName}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.9rem' }}>
              <div className="field">
                <label className="field__label">Email</label>
                <input
                  type="email"
                  className="input"
                  value={form.customerEmail}
                  onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                />
                {errors.customerEmail && <span className="field__error">{errors.customerEmail}</span>}
              </div>
              <div className="field">
                <label className="field__label">Phone</label>
                <input
                  className="input"
                  value={form.customerPhone}
                  onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                />
                {errors.customerPhone && <span className="field__error">{errors.customerPhone}</span>}
              </div>
            </div>

            <div className="field">
              <label className="field__label">Street Address</label>
              <input
                className="input"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              {errors.address && <span className="field__error">{errors.address}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
              <div className="field">
                <label className="field__label">City</label>
                <input
                  className="input"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
                {errors.city && <span className="field__error">{errors.city}</span>}
              </div>
              <div className="field">
                <label className="field__label">Pincode</label>
                <input
                  className="input"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                />
                {errors.pincode && <span className="field__error">{errors.pincode}</span>}
              </div>
            </div>

            <h2 style={{ fontSize: '1.55rem', marginTop: '0.5rem' }}>2. Delivery Method</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {['White-Glove Installation', 'Standard Scheduled Freight'].map((method) => (
                <label
                  key={method}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.75rem',
                    border: form.deliveryMethod === method ? '1px solid var(--terracotta)' : '1px solid var(--border-hairline)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={form.deliveryMethod === method}
                    onChange={() => setForm({ ...form, deliveryMethod: method })}
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <h2 style={{ fontSize: '1.55rem' }}>3. Payment (Demo)</h2>
              <span className="badge badge--terracotta">Simulated Payment — Demo</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--stone)' }}>
              No real charge is made. Orders are stored locally in your browser so you can inspect and update them in the Admin Panel.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.6rem' }}>
              {['UPI (Demo)', 'Card (Demo)', 'COD (Demo)'].map((pm) => (
                <label
                  key={pm}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem',
                    border: form.paymentMethod === pm ? '1px solid var(--terracotta)' : '1px solid var(--border-hairline)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === pm}
                    onChange={() => setForm({ ...form, paymentMethod: pm })}
                  />
                  <span style={{ fontSize: '0.9rem' }}>{pm}</span>
                </label>
              ))}
            </div>

            <button type="submit" className="btn btn--primary" style={{ marginTop: '0.5rem' }}>
              <ShieldCheck size={17} /> Place Demo Order ({formatCurrency(total, settings.currency)})
            </button>
          </form>

          {/* Summary */}
          <div className="surface-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.55rem' }}>Order Summary</h2>
            {cartItems.map((i) => (
              <div key={`${i.productId}-${i.variant}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontSize: '0.9rem' }}>
                <span>
                  {i.name} × {i.qty}
                </span>
                <strong>{formatCurrency(i.price * i.qty, settings.currency)}</strong>
              </div>
            ))}
            <hr className="brass-rule" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--stone)' }}>Subtotal</span>
              <span>{formatCurrency(subtotal, settings.currency)}</span>
            </div>
            {discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--olive)' }}>
                <span>Discount ({appliedCoupon?.code})</span>
                <span>-{formatCurrency(discount, settings.currency)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--stone)' }}>Shipping</span>
              <span>{shipping === 0 ? 'Complimentary' : formatCurrency(shipping, settings.currency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--stone)' }}>Tax ({settings.gstPercent}%)</span>
              <span>{formatCurrency(tax, settings.currency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-hairline)', paddingTop: '0.75rem', fontSize: '1.15rem' }}>
              <strong>Total</strong>
              <strong>{formatCurrency(total, settings.currency)}</strong>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
