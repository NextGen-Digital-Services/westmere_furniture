import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Reveal } from '../Reveal';
import { ProductCard } from '../ProductCard';

export function HomeCatalogSections({ onQuickView }) {
  const { categories, products } = useStore();
  const railRef = useRef(null);

  const published = products.filter((p) => p.status === 'published');
  const newArrivals = published.filter((p) => p.isNew);
  const featured = published.filter((p) => p.featured).slice(0, 3);
  const spotlight = published.find((p) => p.slug === 'milano-walnut-dining-table-set') || published[0];

  const scrollRail = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <>
      {/* Category Marquee Strip */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...categories, ...categories].map((cat, idx) => (
            <span key={`${cat.id}-${idx}`} className="marquee__item">
              <span>{cat.name}</span>
              <span className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>

      {/* 01 / Room Collections */}
      <section id="collections-section" className="section section--ivory">
        <div className="container">
          <div className="section-head">
            <div className="section-head__left">
              <span className="section-marker">01 / ROOM COLLECTIONS</span>
              <h2 className="display-title">
                Curated by <em>Architectural Space</em>
              </h2>
              <p className="section-head__sub">
                From living sanctuaries to executive studies, each room collection pairs warm timber with tailored neutral textures.
              </p>
            </div>
            <Link to="/collections" className="btn btn--outline btn--sm">
              All Collections <ArrowRight size={15} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {categories.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.04}>
                <Link
                  to={`/collections/${cat.slug}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid var(--border-hairline)',
                    backgroundColor: 'var(--parchment)',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}
                >
                  <div className="media-box" style={{ aspectRatio: '4 / 3' }}>
                    <img src={cat.image} alt={cat.name} loading="lazy" />
                  </div>
                  <div
                    style={{
                      padding: '0.95rem 1.05rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                      {cat.name}
                    </span>
                    <ArrowRight size={16} color="var(--brass)" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / New Arrivals Horizontal Rail */}
      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <div className="section-head__left">
              <span className="section-marker">02 / NEW ARRIVALS</span>
              <h2 className="display-title">
                Latest Atelier <em>Silhouettes</em>
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn--icon"
                aria-label="Scroll new arrivals left"
                onClick={() => scrollRail(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="btn--icon"
                aria-label="Scroll new arrivals right"
                onClick={() => scrollRail(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            style={{
              display: 'grid',
              gridAutoFlow: 'column',
              gridAutoColumns: 'minmax(290px, 340px)',
              gap: '1.35rem',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              paddingBottom: '0.75rem'
            }}
          >
            {newArrivals.map((prod) => (
              <div key={prod.id} style={{ scrollSnapAlign: 'start' }}>
                <ProductCard product={prod} onQuickView={onQuickView} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / Featured Split Showcase */}
      {spotlight && (
        <section className="section section--ivory">
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'clamp(1.75rem, 4vw, 4rem)',
                alignItems: 'center',
                marginBottom: '3.5rem'
              }}
            >
              <Reveal>
                <div className="media-box" style={{ aspectRatio: '4 / 3' }}>
                  <img src={spotlight.images?.[0]} alt={spotlight.name} loading="lazy" />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  <span className="section-marker">03 / FEATURED SILHOUETTE</span>
                  <h2 className="display-title">
                    {spotlight.name}
                  </h2>
                  <p style={{ color: 'var(--stone)', fontSize: '1.02rem' }}>
                    {spotlight.description}
                  </p>
                  <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '1rem', fontSize: '0.88rem' }}>
                    <strong>Dimensions:</strong> {spotlight.dimensions}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <Link to={`/product/${spotlight.slug}`} className="btn btn--primary">
                      Inspect Piece
                    </Link>
                    <Link to="/shop" className="btn btn--outline">
                      Browse Catalog
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="grid-products">
              {featured.map((prod) => (
                <ProductCard key={prod.id} product={prod} onQuickView={onQuickView} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
