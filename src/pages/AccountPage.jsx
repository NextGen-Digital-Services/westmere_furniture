import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency, formatDate, generateId } from '../utils/format';

export function AccountPage() {
  const {
    currentUser,
    loginCustomer,
    registerCustomer,
    updateCustomerProfile,
    logoutCustomer
  } = useAuth();
  const { orders, products, settings } = useStore();
  const { wishlistIds } = useCart();
  const { notify } = useToast();

  const [mode, setMode] = useState('login');
  const [tab, setTab] = useState('profile');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: 'guest@example.com',
    password: 'password123',
    phone: ''
  });
  const [newAddress, setNewAddress] = useState({ label: '', line1: '', city: '', pincode: '' });

  const handleAuth = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      const res = loginCustomer(authForm.email, authForm.password);
      notify(res.ok ? 'Signed in.' : res.message, res.ok ? 'success' : 'error');
    } else {
      if (!authForm.name.trim() || !authForm.email.includes('@') || authForm.password.length < 6) {
        notify('Enter name, valid email, and password (6+ chars).', 'error');
        return;
      }
      const res = registerCustomer(authForm);
      notify(res.ok ? 'Account created.' : res.message, res.ok ? 'success' : 'error');
    }
  };

  if (!currentUser) {
    return (
      <>
        <Helmet>
          <title>Account Login — {settings.brandName}</title>
        </Helmet>
        <section className="section section--ivory">
          <div className="container" style={{ maxWidth: '480px' }}>
            <div className="surface-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <span className="eyebrow">Client Portal (Demo)</span>
              <h1 className="display-title">
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </h1>
              <p style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>
                Demo guest login pre-filled: <code>guest@example.com</code> / <code>password123</code>
              </p>

              <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {mode === 'register' && (
                  <div className="field">
                    <label className="field__label">Full Name</label>
                    <input
                      className="input"
                      value={authForm.name}
                      onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    />
                  </div>
                )}
                <div className="field">
                  <label className="field__label">Email</label>
                  <input
                    type="email"
                    className="input"
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field__label">Password</label>
                  <input
                    type="password"
                    className="input"
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  />
                </div>
                {mode === 'register' && (
                  <div className="field">
                    <label className="field__label">Phone</label>
                    <input
                      className="input"
                      value={authForm.phone}
                      onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                    />
                  </div>
                )}
                <button type="submit" className="btn btn--primary">
                  {mode === 'login' ? 'Sign In' : 'Register'}
                </button>
              </form>

              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setMode((m) => (m === 'login' ? 'register' : 'login'))}
              >
                {mode === 'login' ? 'Need an account? Register' : 'Already registered? Sign In'}
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  const myOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
  );
  const savedWishlist = products.filter((p) => wishlistIds.includes(p.id));

  const addAddress = (e) => {
    e.preventDefault();
    if (!newAddress.line1 || !newAddress.city || !newAddress.pincode) return;
    updateCustomerProfile({
      addresses: [...(currentUser.addresses || []), { ...newAddress, id: generateId('ADDR') }]
    });
    setNewAddress({ label: '', line1: '', city: '', pincode: '' });
    notify('Address saved.');
  };

  return (
    <>
      <Helmet>
        <title>My Account — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '2.25rem' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <span className="eyebrow">Client Account</span>
            <h1 className="display-title">{currentUser.name}</h1>
          </div>
          <button type="button" className="btn btn--outline btn--sm" onClick={logoutCustomer}>
            Sign Out
          </button>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {[
              ['profile', 'Profile'],
              ['orders', `Orders (${myOrders.length})`],
              ['addresses', 'Addresses'],
              ['wishlist', `Wishlist (${savedWishlist.length})`]
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`btn btn--sm ${tab === id ? 'btn--walnut' : 'btn--outline'}`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'profile' && (
            <div className="surface-card" style={{ padding: '1.5rem', maxWidth: '520px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h2 style={{ fontSize: '1.5rem' }}>Profile Details</h2>
              <div><strong>Name:</strong> {currentUser.name}</div>
              <div><strong>Email:</strong> {currentUser.email}</div>
              <div><strong>Phone:</strong> {currentUser.phone || 'Not set'}</div>
            </div>
          )}

          {tab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {myOrders.length === 0 ? (
                <div className="surface-card" style={{ padding: '2rem' }}>
                  <p style={{ color: 'var(--stone)', marginBottom: '0.75rem' }}>No orders placed under {currentUser.email} yet.</p>
                  <Link to="/shop" className="btn btn--primary btn--sm">Explore Shop</Link>
                </div>
              ) : (
                myOrders.map((o) => (
                  <div key={o.id} className="surface-card" style={{ padding: '1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                    <div>
                      <strong>{o.id}</strong>
                      <div style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>{formatDate(o.createdAt)} · {o.status}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <strong>{formatCurrency(o.total, settings.currency)}</strong>
                      <Link to={`/track-order?id=${o.id}`} className="btn btn--outline btn--sm">Track</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {(currentUser.addresses || []).map((a) => (
                  <div key={a.id} className="surface-card" style={{ padding: '1rem' }}>
                    <strong>{a.label || 'Saved Address'}</strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--stone)' }}>{a.line1}, {a.city} – {a.pincode}</p>
                  </div>
                ))}
              </div>
              <form onSubmit={addAddress} className="surface-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h3 style={{ fontSize: '1.3rem' }}>Add Address</h3>
                <input className="input" placeholder="Label (e.g. Studio)" value={newAddress.label} onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })} />
                <input className="input" placeholder="Street line" value={newAddress.line1} onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })} />
                <input className="input" placeholder="City" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
                <input className="input" placeholder="Pincode" value={newAddress.pincode} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })} />
                <button type="submit" className="btn btn--primary btn--sm">Save Address</button>
              </form>
            </div>
          )}

          {tab === 'wishlist' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {savedWishlist.length === 0 ? (
                <p style={{ color: 'var(--stone)' }}>Your wishlist is empty.</p>
              ) : (
                savedWishlist.map((p) => (
                  <div key={p.id} className="surface-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                    <Link to={`/product/${p.slug}`} style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>{p.name}</Link>
                    <Link to={`/product/${p.slug}`} className="btn btn--outline btn--sm">View</Link>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
