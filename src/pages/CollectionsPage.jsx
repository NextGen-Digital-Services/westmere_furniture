import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';

export function CollectionsPage() {
  const { slug } = useParams();
  const { categories, products, settings } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const activeCategory = slug ? categories.find((c) => c.slug === slug) : null;
  const published = products.filter((p) => p.status === 'published');
  const categoryProducts = activeCategory
    ? published.filter((p) => p.category.toLowerCase() === activeCategory.name.toLowerCase())
    : [];

  if (slug && activeCategory) {
    return (
      <>
        <Helmet>
          <title>{activeCategory.name} Collection — {settings.brandName}</title>
        </Helmet>

        <section className="section section--linen" style={{ paddingBlock: 'clamp(2.5rem, 4vw, 4rem)' }}>
          <div className="container">
            <Link to="/collections" className="eyebrow" style={{ marginBottom: '0.6rem' }}>
              ← All Collections
            </Link>
            <h1 className="display-title">{activeCategory.name}</h1>
            <p style={{ color: 'var(--stone)', maxWidth: '580px', marginTop: '0.65rem' }}>
              {activeCategory.description}
            </p>
          </div>
        </section>

        <section className="section section--ivory">
          <div className="container">
            {categoryProducts.length === 0 ? (
              <div className="surface-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--stone)', marginBottom: '1rem' }}>
                  No published pieces in this collection yet.
                </p>
                <Link to="/shop" className="btn btn--primary">
                  Browse Full Catalog
                </Link>
              </div>
            ) : (
              <div className="grid-products">
                {categoryProducts.map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
              </div>
            )}
          </div>
        </section>

        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Collections — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: 'clamp(2.5rem, 4vw, 4rem)' }}>
        <div className="container">
          <span className="eyebrow">Architectural Rooms</span>
          <h1 className="display-title" style={{ marginTop: '0.45rem' }}>
            All <em>Collections</em>
          </h1>
        </div>
      </section>

      <section className="section section--ivory">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/collections/${cat.slug}`}
              className="surface-card"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div className="media-box" style={{ aspectRatio: '4 / 3' }}>
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: '1.55rem' }}>{cat.name}</h2>
                  <ArrowRight size={17} color="var(--brass)" />
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--stone)' }}>{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
