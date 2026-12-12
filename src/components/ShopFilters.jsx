import { X } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export function ShopFilters({
  categories,
  allMaterials,
  allColours,
  filters,
  setFilters,
  maxCatalogPrice,
  currency,
  onReset,
  isMobileSheet = false,
  onCloseSheet
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
      {isMobileSheet && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid var(--border-hairline)'
          }}
        >
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
            Filters
          </strong>
          <button
            type="button"
            className="btn--icon"
            aria-label="Close filters"
            onClick={onCloseSheet}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Category */}
      <div className="field">
        <span className="field__label">Category</span>
        <select
          className="select"
          value={filters.category}
          onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
        >
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Max Price Slider */}
      <div className="field">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span className="field__label">Max Price</span>
          <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>
            {formatCurrency(filters.maxPrice, currency)}
          </span>
        </div>
        <input
          type="range"
          min={10000}
          max={maxCatalogPrice}
          step={5000}
          value={filters.maxPrice}
          onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
          style={{ accentColor: 'var(--terracotta)', width: '100%' }}
        />
      </div>

      {/* Material */}
      <div className="field">
        <span className="field__label">Material</span>
        <select
          className="select"
          value={filters.material}
          onChange={(e) => setFilters((f) => ({ ...f, material: e.target.value }))}
        >
          <option value="All">All Materials</option>
          {allMaterials.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Colour */}
      <div className="field">
        <span className="field__label">Finish / Colour</span>
        <select
          className="select"
          value={filters.colour}
          onChange={(e) => setFilters((f) => ({ ...f, colour: e.target.value }))}
        >
          <option value="All">All Finishes</option>
          {allColours.map((col) => (
            <option key={col} value={col}>
              {col}
            </option>
          ))}
        </select>
      </div>

      {/* In Stock Toggle */}
      <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', minHeight: 44 }}>
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) => setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))}
          style={{ width: 18, height: 18, accentColor: 'var(--terracotta)' }}
        />
        <span style={{ fontSize: '0.9rem' }}>In stock only</span>
      </label>

      <button type="button" onClick={onReset} className="btn btn--outline btn--sm">
        Reset Filters
      </button>
    </div>
  );
}
