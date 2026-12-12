import { Link, useLocation } from 'react-router-dom';
import { Home, Store, Heart, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function MobileBottomBar() {
  const { pathname } = useLocation();
  const { itemCount, wishlistIds, setIsCartOpen } = useCart();

  return (
    <nav className="mobile-bottom-bar" aria-label="Mobile quick bar">
      <Link
        to="/"
        className={`mobile-bottom-bar__item ${pathname === '/' ? 'mobile-bottom-bar__item--active' : ''}`}
      >
        <Home size={18} />
        <span>Home</span>
      </Link>
      <Link
        to="/shop"
        className={`mobile-bottom-bar__item ${pathname.startsWith('/shop') ? 'mobile-bottom-bar__item--active' : ''}`}
      >
        <Store size={18} />
        <span>Shop</span>
      </Link>
      <Link
        to="/wishlist"
        className={`mobile-bottom-bar__item ${pathname === '/wishlist' ? 'mobile-bottom-bar__item--active' : ''}`}
      >
        <Heart size={18} />
        <span>Wishlist{wishlistIds.length > 0 ? ` (${wishlistIds.length})` : ''}</span>
      </Link>
      <button
        type="button"
        className="mobile-bottom-bar__item"
        onClick={() => setIsCartOpen(true)}
      >
        <ShoppingBag size={18} />
        <span>Cart{itemCount > 0 ? ` (${itemCount})` : ''}</span>
      </button>
      <Link
        to="/account"
        className={`mobile-bottom-bar__item ${pathname === '/account' ? 'mobile-bottom-bar__item--active' : ''}`}
      >
        <User size={18} />
        <span>Account</span>
      </Link>
    </nav>
  );
}
