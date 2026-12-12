import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function FloatingActions() {
  const { settings } = useStore();
  const [showTop, setShowTop] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState(() => {
    try {
      return Boolean(window.localStorage.getItem('atelier_cookie_ok'));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dismissCookies = () => {
    setCookieDismissed(true);
    try {
      window.localStorage.setItem('atelier_cookie_ok', '1');
    } catch {
      // Ignore storage error
    }
  };

  const whatsappUrl = `https://wa.me/${String(settings.whatsapp || '910000000000').replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello ${settings.brandName}, I would like to enquire about your furniture collection.`
  )}`;

  return (
    <>
      {/* Floating WhatsApp & Back-to-top */}
      <div
        className="no-print"
        style={{
          position: 'fixed',
          right: '1.15rem',
          bottom: '4.85rem',
          zIndex: 550,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem'
        }}
      >
        {showTop && (
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              width: 44,
              height: 44,
              backgroundColor: 'var(--walnut)',
              color: 'var(--ivory)',
              border: '1px solid var(--brass)',
              borderRadius: '2px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <ArrowUp size={18} />
          </button>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Enquiry"
          style={{
            width: 46,
            height: 46,
            backgroundColor: 'var(--olive)',
            color: 'var(--ivory)',
            border: '1px solid var(--ivory)',
            borderRadius: '2px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <MessageCircle size={20} />
        </a>
      </div>

      {/* Dismissible Cookie Notice */}
      {!cookieDismissed && (
        <div
          className="no-print"
          role="region"
          aria-label="Cookie notice"
          style={{
            position: 'fixed',
            left: '1rem',
            bottom: '4.85rem',
            zIndex: 540,
            maxWidth: '340px',
            backgroundColor: 'var(--espresso)',
            color: 'var(--ivory)',
            border: '1px solid var(--brass)',
            padding: '0.9rem 1rem',
            fontSize: '0.8rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="eyebrow" style={{ fontSize: '0.65rem' }}>Browser Storage Notice</span>
            <button
              type="button"
              aria-label="Close notice"
              onClick={dismissCookies}
              style={{ background: 'transparent', border: 0, color: 'var(--ivory)', cursor: 'pointer' }}
            >
              <X size={15} />
            </button>
          </div>
          <p style={{ opacity: 0.88 }}>
            We use local browser storage to preserve your cart, wishlist, and demo store preferences.
          </p>
          <button type="button" onClick={dismissCookies} className="btn btn--primary btn--sm">
            Accept
          </button>
        </div>
      )}
    </>
  );
}
