import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/format';

export function ProductCard({ product, onQuickView }) {
  const { settings } = useStore();
  const { addToCart, toggleWishlist, wishlistIds } = useCart();
  const { notify } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);
  const primaryImg = product.images?.[0] || '';
  const secondaryImg = product.images?.[1] || '';
  const inStock = (product.stock || 0) > 0;

  const handleAdd = () => {
    if (!inStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    notify(`${product.name} added to cart`);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className="product-card__img product-card__img--primary"
          />
          {secondaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="product-card__img product-card__img--alt"
            />
          )}
        </Link>

        <div className="product-card__badges">
          {product.salePrice && (
            <span className="badge badge--terracotta">Sale</span>
          )}
          {product.isNew && <span className="badge badge--walnut">New</span>}
          {!inStock && <span className="badge badge--danger">Out of Stock</span>}
        </div>

        <div className="product-card__overlay-actions">
          <motion.button
            type="button"
            className="btn--icon"
            whileTap={{ scale: 0.86 }}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            onClick={() => {
              toggleWishlist(product.id);
              notify(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
            }}
            style={{
              backgroundColor: isWishlisted ? '#B4572F' : '#FAF6F0',
              color: isWishlisted ? '#F5EFE6' : '#3A2A21'
            }}
          >
            <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
          </motion.button>

          {onQuickView && (
            <button
              type="button"
              className="btn--icon"
              aria-label={`Quick view ${product.name}`}
              onClick={() => onQuickView(product)}
            >
              <Eye size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="product-card__body">
        <span className="product-card__cat">{product.category}</span>
        <Link to={`/product/${product.slug}`} className="product-card__title">
          {product.name}
        </Link>
        <p style={{ fontSize: '0.84rem', color: 'var(--stone)', lineHeight: 1.45 }}>
          {product.materials?.join(' · ')}
        </p>

        <div className="product-card__footer">
          <div className="product-card__price">
            <span className="price-current">
              {formatCurrency(product.salePrice || product.price, settings.currency)}
            </span>
            {product.salePrice && (
              <span className="price-old">
                {formatCurrency(product.price, settings.currency)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!inStock}
            onClick={handleAdd}
            className={`btn btn--sm ${justAdded ? 'btn--walnut' : 'btn--primary'}`}
            aria-label={`Add ${product.name} to cart`}
          >
            {justAdded ? <Check size={15} /> : <ShoppingBag size={15} />}
            <span>{justAdded ? 'Added' : inStock ? 'Add' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
