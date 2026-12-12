import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Heart,
  ShoppingBag,
  MessageCircle,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  X,
  Star,
  Plus,
  Minus
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ProductCard } from '../components/ProductCard';
import { formatCurrency, formatDate } from '../utils/format';

export function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products, reviews, addReview, settings } = useStore();
  const {
    addToCart,
    setIsCartOpen,
    toggleWishlist,
    wishlistIds,
    recordRecentlyViewed,
    recentlyViewedIds
  } = useCart();
  const { notify } = useToast();

  const product = products.find((p) => p.slug === slug) || products[0];

  const [imgIdx, setImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedColour, setSelectedColour] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState('');
  const [revForm, setRevForm] = useState({ author: '', rating: 5, comment: '' });

  useEffect(() => {
    if (!product) return;
    setImgIdx(0);
    setSelectedColour(product.colours?.[0] || '');
    setSelectedMaterial(product.materials?.[0] || '');
    setQty(1);
    recordRecentlyViewed(product.id);
  }, [product?.id, recordRecentlyViewed]);

  if (!product) return null;

  const images = product.images?.length ? product.images : [];
  const inStock = (product.stock || 0) > 0;
  const isWishlisted = wishlistIds.includes(product.id);
  const chosenVariant = [selectedColour, selectedMaterial].filter(Boolean).join(' / ');

  const productReviews = reviews.filter(
    (r) => r.productId === product.id && r.status === 'approved'
  );
  const related = products
    .filter((p) => p.id !== product.id && p.status === 'published' && p.category === product.category)
    .slice(0, 3);
  const recentProducts = recentlyViewedIds
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 3);

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPincodeMsg('Demo check: Please enter a valid 6-digit pincode.');
      return;
    }
    const metroPrefix = ['1', '4', '5', '6'].includes(clean[0]);
    setPincodeMsg(
      metroPrefix
        ? `Demo check: White-glove scheduled delivery available for ${clean}.`
        : `Demo check: Scheduled freight delivery available for ${clean}.`
    );
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!revForm.author.trim() || !revForm.comment.trim()) {
      notify('Please enter your name and review comment.', 'error');
      return;
    }
    addReview({ productId: product.id, ...revForm });
    setRevForm({ author: '', rating: 5, comment: '' });
    notify('Thank you — review published.');
  };

  const whatsappText = encodeURIComponent(
    `Hello ${settings.brandName}, I am interested in ${product.name} (${product.sku}).`
  );

  return (
    <>
      <Helmet>
        <title>{product.name} — {settings.brandName}</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <section className="section section--ivory" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ fontSize: '0.82rem', color: 'var(--stone)', marginBottom: '1.5rem' }}>
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{' '}
            <span style={{ color: 'var(--walnut)' }}>{product.name}</span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'clamp(1.75rem, 4vw, 3.5rem)',
              alignItems: 'start'
            }}
          >
            {/* Gallery */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '4 / 3',
                  backgroundColor: 'var(--linen)',
                  border: '1px solid var(--border-hairline)',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={images[imgIdx] || images[0]}
                  alt={`${product.name} view ${imgIdx + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'zoom-in' }}
                  onClick={() => setLightboxOpen(true)}
                />
                <button
                  type="button"
                  className="btn--icon"
                  aria-label="Zoom image"
                  onClick={() => setLightboxOpen(true)}
                  style={{ position: 'absolute', right: '0.75rem', bottom: '0.75rem' }}
                >
                  <ZoomIn size={17} />
                </button>
              </div>

              {images.length > 1 && (
                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  {images.map((src, i) => (
                    <button
                      key={`${src}-${i}`}
                      type="button"
                      onClick={() => setImgIdx(i)}
                      style={{
                        width: 84,
                        height: 64,
                        padding: 0,
                        border: i === imgIdx ? '2px solid var(--terracotta)' : '1px solid var(--border-hairline)',
                        backgroundColor: 'var(--linen)',
                        cursor: 'pointer',
                        overflow: 'hidden'
                      }}
                    >
                      <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="eyebrow">{product.category}</span>
                <span className="badge badge--linen">{product.sku}</span>
                <span className={`badge ${inStock ? 'badge--olive' : 'badge--danger'}`}>
                  {inStock ? `In Stock (${product.stock})` : 'Out of Stock'}
                </span>
              </div>

              <h1 className="display-title">{product.name}</h1>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.85rem' }}>
                <strong style={{ fontSize: '1.65rem', color: 'var(--walnut)' }}>
                  {formatCurrency(product.salePrice || product.price, settings.currency)}
                </strong>
                {product.salePrice && (
                  <>
                    <span className="price-old" style={{ fontSize: '1.05rem' }}>
                      {formatCurrency(product.price, settings.currency)}
                    </span>
                    <span className="badge badge--terracotta">
                      Save {Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                    </span>
                  </>
                )}
              </div>

              <p style={{ color: 'var(--stone)', fontSize: '1rem' }}>{product.description}</p>

              {/* Variants */}
              {product.colours?.length > 0 && (
                <div className="field">
                  <span className="field__label">Finish / Colour</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {product.colours.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSelectedColour(c)}
                        className={`btn btn--sm ${selectedColour === c ? 'btn--walnut' : 'btn--outline'}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.materials?.length > 0 && (
                <div className="field">
                  <span className="field__label">Material Option</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {product.materials.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSelectedMaterial(m)}
                        className={`btn btn--sm ${selectedMaterial === m ? 'btn--walnut' : 'btn--outline'}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Purchase Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', paddingTop: '0.35rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border-strong)', minHeight: 44 }}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    style={{ width: 42, height: 42, background: 'transparent', border: 0, cursor: 'pointer' }}
                  >
                    <Minus size={15} />
                  </button>
                  <span style={{ paddingInline: '0.85rem', fontWeight: 500 }}>{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                    style={{ width: 42, height: 42, background: 'transparent', border: 0, cursor: 'pointer' }}
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!inStock}
                  className="btn btn--primary"
                  onClick={() => {
                    addToCart(product, qty, chosenVariant);
                    notify(`${product.name} added to cart`);
                    setIsCartOpen(true);
                  }}
                >
                  <ShoppingBag size={16} /> Add to Cart
                </button>

                <button
                  type="button"
                  disabled={!inStock}
                  className="btn btn--walnut"
                  onClick={() => {
                    addToCart(product, qty, chosenVariant);
                    navigate('/checkout');
                  }}
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  className="btn--icon"
                  aria-label="Toggle wishlist"
                  onClick={() => {
                    toggleWishlist(product.id);
                    notify(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
                  }}
                  style={{
                    backgroundColor: isWishlisted ? 'var(--terracotta)' : 'var(--parchment)',
                    color: isWishlisted ? 'var(--ivory)' : 'var(--walnut)'
                  }}
                >
                  <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Delivery Check (Demo) & WhatsApp */}
              <div className="surface-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <span className="field__label">Delivery Availability Check (Demo)</span>
                <form onSubmit={handlePincodeCheck} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    maxLength={6}
                    className="input"
                    placeholder="Enter 6-digit pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                  />
                  <button type="submit" className="btn btn--outline btn--sm">
                    Check
                  </button>
                </form>
                {pincodeMsg && <p style={{ fontSize: '0.82rem', color: 'var(--olive)' }}>{pincodeMsg}</p>}
                <a
                  href={`https://wa.me/${String(settings.whatsapp || '').replace(/\D/g, '')}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline btn--sm"
                  style={{ alignSelf: 'flex-start' }}
                >
                  <MessageCircle size={15} /> Enquire on WhatsApp
                </a>
              </div>

              {/* Specifications Table */}
              <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '1rem' }}>
                <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Specifications</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                      <th style={{ textAlign: 'left', padding: '0.55rem 0', color: 'var(--stone)', fontWeight: 500 }}>
                        Dimensions
                      </th>
                      <td style={{ padding: '0.55rem 0' }}>{product.dimensions}</td>
                    </tr>
                    {Object.entries(product.specs || {}).map(([k, v]) => (
                      <tr key={k} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                        <th style={{ textAlign: 'left', padding: '0.55rem 0', color: 'var(--stone)', fontWeight: 500 }}>
                          {k}
                        </th>
                        <td style={{ padding: '0.55rem 0' }}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div style={{ marginTop: '4rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border-hairline)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '2.5rem' }}>
              <div>
                <span className="eyebrow">Client Notes</span>
                <h2 style={{ fontSize: '1.85rem', marginBlock: '0.4rem 1.25rem' }}>
                  Reviews ({productReviews.length})
                </h2>
                {productReviews.length === 0 ? (
                  <p style={{ color: 'var(--stone)' }}>No reviews yet for this piece.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {productReviews.map((r) => (
                      <div key={r.id} className="surface-card" style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                          <strong>{r.author}</strong>
                          <span style={{ display: 'inline-flex', gap: '2px', color: 'var(--brass)' }}>
                            {Array.from({ length: r.rating }).map((_, idx) => (
                              <Star key={idx} size={14} fill="currentColor" />
                            ))}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--stone)' }}>{r.comment}</p>
                        <span style={{ fontSize: '0.75rem', color: 'var(--stone)' }}>
                          {formatDate(r.createdAt)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleAddReview}
                className="surface-card"
                style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
              >
                <h3 style={{ fontSize: '1.45rem' }}>Leave a Review</h3>
                <div className="field">
                  <label className="field__label">Your Name</label>
                  <input
                    className="input"
                    value={revForm.author}
                    onChange={(e) => setRevForm((f) => ({ ...f, author: e.target.value }))}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="field">
                  <label className="field__label">Rating</label>
                  <select
                    className="select"
                    value={revForm.rating}
                    onChange={(e) => setRevForm((f) => ({ ...f, rating: Number(e.target.value) }))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label className="field__label">Comment</label>
                  <textarea
                    className="textarea"
                    value={revForm.comment}
                    onChange={(e) => setRevForm((f) => ({ ...f, comment: e.target.value }))}
                    placeholder="Share impressions on finish, comfort, and proportions"
                  />
                </div>
                <button type="submit" className="btn btn--walnut">
                  Submit Review
                </button>
              </form>
            </div>
          </div>

          {/* Related & Recently Viewed */}
          {related.length > 0 && (
            <div style={{ marginTop: '4rem' }}>
              <h2 className="display-title" style={{ marginBottom: '1.5rem' }}>
                Complementary <em>Pieces</em>
              </h2>
              <div className="grid-products">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {recentProducts.length > 0 && (
            <div style={{ marginTop: '3.5rem' }}>
              <h2 className="display-title" style={{ marginBottom: '1.5rem' }}>
                Recently <em>Viewed</em>
              </h2>
              <div className="grid-products">
                {recentProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox with Swipe / Prev-Next */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              backgroundColor: 'rgba(20, 14, 10, 0.94)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxOpen(false)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: 44,
                height: 44,
                backgroundColor: 'var(--espresso)',
                color: 'var(--ivory)',
                border: '1px solid var(--brass)',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>

            {images.length > 1 && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                style={{
                  position: 'absolute',
                  left: '1rem',
                  width: 44,
                  height: 44,
                  backgroundColor: 'var(--espresso)',
                  color: 'var(--ivory)',
                  border: '1px solid var(--brass)',
                  cursor: 'pointer'
                }}
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <motion.img
              key={imgIdx}
              drag={images.length > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) setImgIdx((i) => (i + 1) % images.length);
                if (info.offset.x > 60) setImgIdx((i) => (i - 1 + images.length) % images.length);
              }}
              src={images[imgIdx]}
              alt={product.name}
              style={{ maxHeight: '84vh', maxWidth: '88vw', objectFit: 'contain' }}
            />

            {images.length > 1 && (
              <button
                type="button"
                aria-label="Next image"
                onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  width: 44,
                  height: 44,
                  backgroundColor: 'var(--espresso)',
                  color: 'var(--ivory)',
                  border: '1px solid var(--brass)',
                  cursor: 'pointer'
                }}
              >
                <ChevronRight size={20} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
