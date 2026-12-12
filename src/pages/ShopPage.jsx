import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { LayoutGrid, List, SlidersHorizontal, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { ShopFilters } from '../components/ShopFilters';
import { formatCurrency } from '../utils/format';

export function ShopPage() {
  const { products, categories, settings } = useStore();
  const { addToCart } = useCart();
  const { notify } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const published = useMemo(
    () => products.filter((p) => p.status === 'published'),
    [products]
  );

  const maxCatalogPrice = useMemo(
    () => Math.max(300000, ...published.map((p) => p.price || 0)),
    [published]
  );

  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(searchInput, 250);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(9);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [loadingSkeleton, setLoadingSkeleton] = useState(false);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'All',
    material: 'All',
    colour: 'All',
    maxPrice: maxCatalogPrice,
    inStockOnly: false
  });

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchInput(q);
    const cat = searchParams.get('category');
    if (cat) setFilters((f) => ({ ...f, category: cat }));
  }, [searchParams]);

  const allMaterials = useMemo(
    () => Array.from(new Set(published.flatMap((p) => p.materials || []))),
    [published]
  );
  const allColours = useMemo(
    () => Array.from(new Set(published.flatMap((p) => p.colours || []))),
    [published]
  );

  const triggerBriefSkeleton = () => {
    setLoadingSkeleton(true);
    setTimeout(() => setLoadingSkeleton(false), 180);
  };

  const handleSetFilters = (updater) => {
    triggerBriefSkeleton();
    setFilters(updater);
  };

  const resetFilters = () => {
    setSearchInput('');
    setSearchParams({});
    setFilters({
      category: 'All',
      material: 'All',
      colour: 'All',
      maxPrice: maxCatalogPrice,
      inStockOnly: false
    });
  };

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const list = published.filter((p) => {
      const effectivePrice = p.salePrice || p.price;
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (effectivePrice > filters.maxPrice) return false;
      if (filters.material !== 'All' && !(p.materials || []).includes(filters.material)) return false;
      if (filters.colour !== 'All' && !(p.colours || []).includes(filters.colour)) return false;
      if (filters.inStockOnly && (p.stock || 0) <= 0) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !(p.description || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [published, debouncedSearch, filters, sortBy]);

  const suggestions = searchInput.trim()
    ? published
        .filter((p) => p.name.toLowerCase().includes(searchInput.trim().toLowerCase()))
        .slice(0, 4)
    : [];

  return (
    <>
      <Helmet>
        <title>Shop Collection — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
        <div className="container">
          <span className="eyebrow">Catalog</span>
          <h1 className="display-title" style={{ marginTop: '0.45rem' }}>
            All Atelier <em>Pieces</em>
          </h1>

          {/* Category Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.35rem' }}>
            {['All', ...categories.map((c) => c.name)].map((catName) => (
              <button
                key={catName}
                type="button"
                onClick={() => handleSetFilters((f) => ({ ...f, category: catName }))}
                className={`btn btn--sm ${
                  filters.category === catName ? 'btn--walnut' : 'btn--outline'
                }`}
              >
                {catName}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ivory" style={{ paddingTop: '2.5rem' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr)',
            gap: '2rem'
          }}
        >
          {/* Toolbar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.85rem',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--border-hairline)'
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '400px' }}>
              <Search
                size={16}
                color="var(--stone)"
                style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="search"
                className="input"
                style={{ paddingLeft: '2.3rem' }}
                placeholder="Search pieces, walnut, bouclé..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Search products"
              />
              {searchInput && suggestions.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: '100%',
                    backgroundColor: 'var(--parchment)',
                    border: '1px solid var(--border-hairline)',
                    zIndex: 20
                  }}
                >
                  {suggestions.map((s) => (
                    <Link
                      key={s.id}
                      to={`/product/${s.slug}`}
                      style={{
                        display: 'block',
                        padding: '0.5rem 0.75rem',
                        fontSize: '0.86rem',
                        borderBottom: '1px solid var(--border-hairline)'
                      }}
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>
                {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
              </span>

              <button
                type="button"
                className="btn btn--outline btn--sm shop-mobile-filter-btn"
                onClick={() => setMobileFilterOpen(true)}
              >
                <SlidersHorizontal size={15} /> Filters
              </button>

              <select
                className="select"
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ width: 'auto', minWidth: '175px' }}
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <div style={{ display: 'inline-flex', gap: '0.25rem' }}>
                <button
                  type="button"
                  className="btn--icon"
                  aria-label="Grid view"
                  onClick={() => setViewMode('grid')}
                  style={{
                    backgroundColor: viewMode === 'grid' ? 'var(--walnut)' : 'var(--parchment)',
                    color: viewMode === 'grid' ? 'var(--ivory)' : 'var(--walnut)'
                  }}
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  type="button"
                  className="btn--icon"
                  aria-label="List view"
                  onClick={() => setViewMode('list')}
                  style={{
                    backgroundColor: viewMode === 'list' ? 'var(--walnut)' : 'var(--parchment)',
                    color: viewMode === 'list' ? 'var(--ivory)' : 'var(--walnut)'
                  }}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar + Results */}
          <div className="shop-layout">
            <aside className="shop-sidebar" aria-label="Product filters">
              <ShopFilters
                categories={categories}
                allMaterials={allMaterials}
                allColours={allColours}
                filters={filters}
                setFilters={handleSetFilters}
                maxCatalogPrice={maxCatalogPrice}
                currency={settings.currency}
                onReset={resetFilters}
              />
            </aside>

            <div>
              {loadingSkeleton ? (
                <div className="grid-products">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="skeleton" style={{ height: 340 }} />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div
                  className="surface-card"
                  style={{ padding: '3rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}
                >
                  <h3 style={{ fontSize: '1.6rem' }}>No matching furniture found</h3>
                  <p style={{ color: 'var(--stone)' }}>
                    Try adjusting your price ceiling, material filter, or search phrase.
                  </p>
                  <button type="button" onClick={resetFilters} className="btn btn--primary btn--sm">
                    Clear All Filters
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid-products">
                  {filtered.slice(0, visibleCount).map((prod) => (
                    <ProductCard key={prod.id} product={prod} onQuickView={setQuickViewProduct} />
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {filtered.slice(0, visibleCount).map((prod) => (
                    <div
                      key={prod.id}
                      className="surface-card"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        overflow: 'hidden'
                      }}
                    >
                      <Link to={`/product/${prod.slug}`} style={{ aspectRatio: '4/3', backgroundColor: 'var(--linen)' }}>
                        <img
                          src={prod.images?.[0]}
                          alt={prod.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </Link>
                      <div style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        <span className="eyebrow">{prod.category}</span>
                        <Link to={`/product/${prod.slug}`} style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
                          {prod.name}
                        </Link>
                        <p style={{ fontSize: '0.9rem', color: 'var(--stone)' }}>{prod.description}</p>
                        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                          <strong style={{ fontSize: '1.1rem' }}>
                            {formatCurrency(prod.salePrice || prod.price, settings.currency)}
                          </strong>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                              type="button"
                              className="btn btn--primary btn--sm"
                              onClick={() => {
                                addToCart(prod, 1);
                                notify(`${prod.name} added to cart`);
                              }}
                            >
                              Add to Cart
                            </button>
                            <Link to={`/product/${prod.slug}`} className="btn btn--outline btn--sm">
                              Inspect
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {filtered.length > visibleCount && (
                <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => setVisibleCount((c) => c + 6)}
                  >
                    Load More Pieces
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Bottom-Sheet Filters */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="drawer-backdrop"
              onClick={() => setMobileFilterOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28 }}
              style={{
                position: 'fixed',
                left: 0,
                right: 0,
                bottom: 0,
                maxHeight: '85vh',
                overflowY: 'auto',
                backgroundColor: 'var(--ivory)',
                borderTop: '1px solid var(--brass)',
                padding: '1.35rem',
                zIndex: 1300
              }}
            >
              <ShopFilters
                categories={categories}
                allMaterials={allMaterials}
                allColours={allColours}
                filters={filters}
                setFilters={handleSetFilters}
                maxCatalogPrice={maxCatalogPrice}
                currency={settings.currency}
                onReset={resetFilters}
                isMobileSheet
                onCloseSheet={() => setMobileFilterOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />

      <style>{`
        .shop-layout {
          display: grid;
          grid-template-columns: 260px minmax(0, 1fr);
          gap: 2.25rem;
          align-items: start;
        }
        .shop-mobile-filter-btn { display: none; }
        @media (max-width: 900px) {
          .shop-layout { grid-template-columns: minmax(0, 1fr); }
          .shop-sidebar { display: none; }
          .shop-mobile-filter-btn { display: inline-flex; }
        }
      `}</style>
    </>
  );
}
