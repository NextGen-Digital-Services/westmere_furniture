import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Shield
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useDebounce } from '../hooks/useDebounce';

export function Header() {
  const { settings, categories, products } = useStore();
  const { itemCount, wishlistIds, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedTerm = useDebounce(searchTerm, 200);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const suggestions = debouncedTerm.trim()
    ? products
        .filter(
          (p) =>
            p.status === 'published' &&
            (p.name.toLowerCase().includes(debouncedTerm.toLowerCase()) ||
              p.category.toLowerCase().includes(debouncedTerm.toLowerCase()))
        )
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchTerm.trim())}`);
  };

  return (
    <>
      {settings.announcementBar && (
        <div className="announce-bar">{settings.announcementBar}</div>
      )}

      <header
        className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="container site-header__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className="header-action-btn mobile-menu-toggle"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={22} />
            </button>

            <Link to="/" className="site-logo" onClick={() => setMegaOpen(false)}>
              {settings.logoUrl && (
                <img
                  src={settings.logoUrl}
                  alt={settings.brandName}
                  className="site-logo__img"
                />
              )}
              <span>{settings.brandName}</span>
            </Link>
          </div>

          <nav className="site-nav" aria-label="Primary navigation">
            <div
              onMouseEnter={() => setMegaOpen(true)}
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
                }
              >
                Shop <ChevronDown size={14} />
              </NavLink>
            </div>
            <NavLink
              to="/collections"
              className={({ isActive }) =>
                `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
              }
            >
              Collections
            </NavLink>
            <NavLink
              to="/custom-furniture"
              className={({ isActive }) =>
                `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
              }
            >
              Custom Quote
            </NavLink>
            <NavLink
              to="/craftsmanship"
              className={({ isActive }) =>
                `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
              }
            >
              Craftsmanship
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/track-order"
              className={({ isActive }) =>
                `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
              }
            >
              Track Order
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="header-action-btn"
              aria-label="Search catalog"
              onClick={() => setSearchOpen((s) => !s)}
            >
              <Search size={19} />
            </button>

            <Link
              to="/wishlist"
              className="header-action-btn"
              aria-label={`Wishlist (${wishlistIds.length} items)`}
            >
              <Heart size={19} />
              {wishlistIds.length > 0 && (
                <span className="header-badge">{wishlistIds.length}</span>
              )}
            </Link>

            <button
              type="button"
              className="header-action-btn"
              aria-label={`Shopping cart (${itemCount} items)`}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && <span className="header-badge">{itemCount}</span>}
            </button>

            <Link to="/account" className="header-action-btn" aria-label="My account">
              <User size={19} />
            </Link>

            <Link
              to="/admin"
              className="header-action-btn"
              aria-label="Admin Panel"
              title="Admin Panel"
            >
              <Shield size={18} />
            </Link>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mega-menu"
            >
              <div className="container mega-menu__grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <span className="eyebrow">Curated Rooms</span>
                  <p style={{ fontSize: '0.88rem', color: 'var(--stone)' }}>
                    Explore architectural timber, bouclé seating, and stone tables across eight room categories.
                  </p>
                  <Link
                    to="/shop"
                    className="btn btn--outline btn--sm"
                    onClick={() => setMegaOpen(false)}
                    style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
                  >
                    View All Pieces
                  </Link>
                </div>

                <div className="mega-menu__cats">
                  {categories.slice(0, 8).map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/collections/${cat.slug}`}
                      className="mega-menu__tile"
                      onClick={() => setMegaOpen(false)}
                    >
                      <div style={{ aspectRatio: '16/10', overflow: 'hidden', backgroundColor: 'var(--linen)' }}>
                        <img
                          src={cat.image}
                          alt={cat.name}
                          loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                        {cat.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                backgroundColor: 'var(--parchment)',
                borderTop: '1px solid var(--border-hairline)',
                overflow: 'hidden'
              }}
            >
              <div className="container" style={{ paddingBlock: '1rem' }}>
                <form
                  onSubmit={handleSearchSubmit}
                  style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
                >
                  <input
                    type="search"
                    className="input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search walnut tables, bouclé sofas, wardrobes..."
                    aria-label="Search furniture"
                    autoFocus
                  />
                  <button type="submit" className="btn btn--primary">
                    Search
                  </button>
                  <button
                    type="button"
                    className="btn--icon"
                    aria-label="Close search"
                    onClick={() => setSearchOpen(false)}
                  >
                    <X size={18} />
                  </button>
                </form>

                {suggestions.length > 0 && (
                  <div
                    style={{
                      marginTop: '0.75rem',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                      gap: '0.65rem'
                    }}
                  >
                    {suggestions.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                          padding: '0.45rem',
                          border: '1px solid var(--border-hairline)',
                          backgroundColor: 'var(--ivory)'
                        }}
                      >
                        <img
                          src={p.images?.[0]}
                          alt={p.name}
                          style={{ width: 48, height: 48, objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{p.name}</div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--stone)' }}>
                            {p.category}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="drawer-backdrop"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28 }}
              aria-label="Mobile navigation"
              style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                left: 0,
                width: 'min(320px, 88vw)',
                backgroundColor: 'var(--espresso)',
                color: 'var(--ivory)',
                zIndex: 1300,
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                overflowY: 'auto'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid rgba(176,141,87,0.3)'
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
                  {settings.brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                  style={{
                    minWidth: 44,
                    minHeight: 44,
                    background: 'transparent',
                    border: 0,
                    color: 'var(--ivory)',
                    cursor: 'pointer'
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              {[
                ['Home', '/'],
                ['Shop Catalog', '/shop'],
                ['Collections', '/collections'],
                ['Custom Quote', '/custom-furniture'],
                ['Craftsmanship', '/craftsmanship'],
                ['About Us', '/about'],
                ['Track Order', '/track-order'],
                ['FAQ', '/faq'],
                ['Contact', '/contact'],
                ['My Account', '/account'],
                ['Admin Panel', '/admin']
              ].map(([label, to]) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    paddingBlock: '0.65rem',
                    borderBottom: '1px solid rgba(245,239,230,0.08)',
                    fontSize: '0.96rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase'
                  }}
                >
                  {label}
                </Link>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
