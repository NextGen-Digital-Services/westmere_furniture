import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';

export function ShippingReturnsPage() {
  const { settings } = useStore();
  return (
    <>
      <Helmet>
        <title>Shipping & Returns — {settings.brandName}</title>
      </Helmet>
      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <span className="eyebrow">Logistics & Care</span>
          <h1 className="display-title">Shipping & Returns</h1>
          <div className="surface-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h2 style={{ fontSize: '1.4rem' }}>Scheduled White-Glove & Freight Delivery</h2>
            <p style={{ color: 'var(--stone)' }}>
              Orders above {formatCurrency(settings.freeShippingThreshold, settings.currency)} qualify for complimentary shipping. Standard freight below that threshold is billed at {formatCurrency(settings.shippingFee, settings.currency)}.
            </p>
            <h2 style={{ fontSize: '1.4rem' }}>Inspection & Return Window</h2>
            <p style={{ color: 'var(--stone)' }}>
              Please inspect your furniture upon placement. If a piece arrives with transit damage or hardware discrepancy, contact {settings.email} immediately for repair or replacement coordination.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPage() {
  const { settings } = useStore();
  return (
    <>
      <Helmet>
        <title>Privacy Policy — {settings.brandName}</title>
      </Helmet>
      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <span className="eyebrow">Legal</span>
          <h1 className="display-title">Privacy Policy</h1>
          <div className="surface-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem', color: 'var(--stone)' }}>
            <p>
              In this frontend demonstration storefront for {settings.brandName}, information you enter into checkout, newsletter signup, account login, or enquiry forms is stored locally inside your browser (localStorage) and is not transmitted to an external server.
            </p>
            <p>
              You may clear demo data at any time from Admin Settings or by clearing site storage in your browser.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  const { settings } = useStore();
  return (
    <>
      <Helmet>
        <title>Terms of Service — {settings.brandName}</title>
      </Helmet>
      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <span className="eyebrow">Legal</span>
          <h1 className="display-title">Terms of Service</h1>
          <div className="surface-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem', color: 'var(--stone)' }}>
            <p>
              Natural timber grain, stone veining, and woven textiles vary subtly from piece to piece, reflecting the natural materials used in each silhouette.
            </p>
            <p>
              Custom-dimension orders begin workshop production after final measurement confirmation. Contact {settings.email} for assistance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  const { settings } = useStore();
  return (
    <>
      <Helmet>
        <title>Page Not Found — {settings.brandName}</title>
      </Helmet>
      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center', paddingBlock: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <span className="eyebrow">Error 404</span>
          <h1 className="display-title" style={{ fontSize: 'var(--text-3xl)' }}>
            Room Not <em>Found</em>
          </h1>
          <p style={{ color: 'var(--stone)' }}>
            The page you requested has moved or does not exist in our catalog.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Link to="/" className="btn btn--primary">Return Home</Link>
            <Link to="/shop" className="btn btn--outline">Browse Shop</Link>
          </div>
        </div>
      </section>
    </>
  );
}
