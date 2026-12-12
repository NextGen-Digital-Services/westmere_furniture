import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/format';

export function QuickViewModal({ product, onClose }) {
  const { settings } = useStore();
  const { addToCart, setIsCartOpen } = useCart();
  const { notify } = useToast();
  const [selectedColour, setSelectedColour] = useState(product?.colours?.[0] || '');

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="drawer-backdrop"
            onClick={onClose}
          />
          <div className="modal-center" role="dialog" aria-modal="true" aria-label={product.name}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="modal-card"
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
                }}
              >
                <div style={{ aspectRatio: '4/3', backgroundColor: 'var(--linen)' }}>
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span className="eyebrow">{product.category}</span>
                    <button
                      type="button"
                      className="btn--icon"
                      aria-label="Close quick view"
                      onClick={onClose}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <h3 style={{ fontSize: '1.9rem' }}>{product.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                    <strong style={{ fontSize: '1.25rem', color: 'var(--terracotta)' }}>
                      {formatCurrency(product.salePrice || product.price, settings.currency)}
                    </strong>
                    {product.salePrice && (
                      <span className="price-old">
                        {formatCurrency(product.price, settings.currency)}
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.92rem', color: 'var(--stone)' }}>{product.description}</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--walnut)' }}>
                    <strong>Dimensions:</strong> {product.dimensions}
                  </p>

                  {product.colours?.length > 0 && (
                    <div className="field">
                      <span className="field__label">Finish / Colour</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {product.colours.map((col) => (
                          <button
                            key={col}
                            type="button"
                            onClick={() => setSelectedColour(col)}
                            className={`btn btn--sm ${
                              (selectedColour || product.colours[0]) === col
                                ? 'btn--walnut'
                                : 'btn--outline'
                            }`}
                          >
                            {col}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <button
                      type="button"
                      disabled={(product.stock || 0) <= 0}
                      className="btn btn--primary"
                      onClick={() => {
                        const chosen = selectedColour || product.colours?.[0] || 'Standard';
                        addToCart(product, 1, chosen);
                        notify(`${product.name} added to cart`);
                        onClose();
                        setIsCartOpen(true);
                      }}
                    >
                      <ShoppingBag size={16} />
                      Add to Cart
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      className="btn btn--outline"
                      onClick={onClose}
                    >
                      Full Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
