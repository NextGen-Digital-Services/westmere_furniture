import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useStore } from '../context/StoreContext';

export function AboutPage() {
  const { settings } = useStore();

  return (
    <>
      <Helmet>
        <title>About Us — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '3rem' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <span className="eyebrow">The Studio</span>
          <h1 className="display-title" style={{ marginTop: '0.45rem' }}>
            Architectural Warmth for <em>Modern Living</em>
          </h1>
          <p style={{ color: 'var(--stone)', fontSize: '1.06rem', marginTop: '1rem' }}>
            {settings.brandName} brings together architectural cabinetry, sculpted seating, and stone table silhouettes designed to anchor calm, light-filled spaces.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center'
          }}
        >
          <div className="media-box" style={{ aspectRatio: '4 / 3' }}>
            <img
              src="/images/manufacturing/walnut-desk-finishing.png"
              alt="Craftsmen finishing a walnut executive desk in the workshop"
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <span className="eyebrow">Design Ethos</span>
            <h2 className="display-title">Proportion, Material, Restraint</h2>
            <p style={{ color: 'var(--stone)' }}>
              Rather than chasing seasonal excess, our collection focuses on balanced silhouettes: curved bouclé upholstery, book-matched walnut grain, and warm concealed lighting built directly into shelving and consoles.
            </p>
            <p style={{ color: 'var(--stone)' }}>
              Visit our showroom at {settings.address} or collaborate with our workshop on made-to-measure cabinetry and seating.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.5rem' }}>
              <Link to="/shop" className="btn btn--primary">Explore Collection</Link>
              <Link to="/contact" className="btn btn--outline">Contact Showroom</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
