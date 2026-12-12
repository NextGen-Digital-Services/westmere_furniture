import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlistIds } = useCart();
  const { products, settings } = useStore();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <>
      <Helmet>
        <title>Wishlist — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">Saved Selection</span>
          <h1 className="display-title" style={{ marginTop: '0.35rem' }}>
            Your <em>Wishlist</em>
          </h1>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          {savedProducts.length === 0 ? (
            <div className="surface-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <Heart size={34} color="var(--stone)" />
              <h2 style={{ fontSize: '1.6rem' }}>No saved pieces yet</h2>
              <p style={{ color: 'var(--stone)' }}>
                Tap the heart icon on any furniture piece to save it here for comparison.
              </p>
              <Link to="/shop" className="btn btn--primary">
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="grid-products">
              {savedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
