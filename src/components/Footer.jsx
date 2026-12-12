import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';

export function Footer() {
  const { settings, addSubscriber } = useStore();
  const { notify } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      notify('Please enter a valid email address.', 'error');
      return;
    }
    const added = addSubscriber(email);
    notify(added ? 'Subscribed to atelier updates.' : 'You are already subscribed.');
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem' }}>
              {settings.brandName}
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--linen)', opacity: 0.82, maxWidth: '320px' }}>
              {settings.tagline}. Made-to-order timber, stone, and tailored upholstery pieces crafted for quiet, enduring interiors.
            </p>
            <div style={{ fontSize: '0.84rem', color: 'var(--brass)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span>{settings.address}</span>
              <span>{settings.phone} · {settings.email}</span>
              <span>{settings.hours}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <span className="eyebrow" style={{ marginBottom: '0.35rem' }}>Explore</span>
            <Link to="/shop">Shop All Furniture</Link>
            <Link to="/collections">Room Collections</Link>
            <Link to="/custom-furniture">Custom Furniture Quote</Link>
            <Link to="/craftsmanship">Our Manufacturing</Link>
            <Link to="/track-order">Order Tracking</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <span className="eyebrow" style={{ marginBottom: '0.35rem' }}>Client Care</span>
            <Link to="/about">About the Studio</Link>
            <Link to="/contact">Contact & Showroom</Link>
            <Link to="/faq">Frequently Asked Questions</Link>
            <Link to="/shipping-returns">Shipping & Returns</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <span className="eyebrow">Journal & Releases</span>
            <p style={{ fontSize: '0.86rem', color: 'var(--linen)', opacity: 0.82 }}>
              Receive seasonal timber notes and new silhouette releases directly from our studio.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="email"
                className="input"
                aria-label="Email for newsletter"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  backgroundColor: 'var(--walnut)',
                  color: 'var(--ivory)',
                  borderColor: 'rgba(176,141,87,0.4)'
                }}
              />
              <button type="submit" className="btn btn--primary" aria-label="Subscribe">
                <ArrowRight size={17} />
              </button>
            </form>
            <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.82rem', color: 'var(--brass)' }}>
              <a href={settings.instagram || '#'} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={settings.pinterest || '#'} target="_blank" rel="noreferrer">
                Pinterest
              </a>
              <Link to="/admin">Admin Panel</Link>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.8rem',
            color: 'var(--stone)'
          }}
        >
          <span>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</span>
          <span>Frontend Demo Store · Data saved locally in browser</span>
        </div>
      </div>
    </footer>
  );
}
