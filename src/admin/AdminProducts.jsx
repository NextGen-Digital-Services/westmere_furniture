import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Plus, Copy, Trash2, Edit2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { AdminProductDrawer } from './AdminProductDrawer';
import { formatCurrency } from '../utils/format';

export function AdminProducts() {
  const {
    products,
    categories,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    duplicateProduct
  } = useStore();
  const { notify } = useToast();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [catFilter, setCatFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [selectedIds, setSelectedIds] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(searchParams.get('new') === '1');
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (catFilter !== 'All' && p.category !== catFilter) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sortBy === 'price') list.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    else if (sortBy === 'stock') list.sort((a, b) => (a.stock || 0) - (b.stock || 0));
    else list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, query, catFilter, sortBy]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBulkAction = (action) => {
    if (selectedIds.length === 0) return;
    if (action === 'delete') {
      if (!window.confirm(`Delete ${selectedIds.length} selected product(s)?`)) return;
      selectedIds.forEach(deleteProduct);
      notify('Selected products deleted.');
    } else {
      selectedIds.forEach((id) => updateProduct(id, { status: action }));
      notify(`Updated ${selectedIds.length} product(s) to ${action}.`);
    }
    setSelectedIds([]);
  };

  const handleSave = (payload) => {
    if (editing) {
      updateProduct(editing.id, payload);
      notify('Product updated.');
    } else {
      addProduct(payload);
      notify('Product created & published.');
    }
    setDrawerOpen(false);
    setEditing(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Products — Admin — {settings.brandName}</title>
      </Helmet>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Catalog Management</span>
          <h1 className="display-title">Products ({products.length})</h1>
        </div>
        <button
          type="button"
          className="btn btn--primary btn--sm"
          onClick={() => {
            setEditing(null);
            setDrawerOpen(true);
          }}
        >
          <Plus size={15} /> Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="adm-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <input
          type="search"
          className="input"
          style={{ flex: '1 1 220px' }}
          placeholder="Search name or SKU..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="select" style={{ width: 'auto' }} value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
        <select className="select" style={{ width: 'auto' }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="price">Sort: Price</option>
          <option value="stock">Sort: Stock</option>
        </select>
      </div>

      {selectedIds.length > 0 && (
        <div className="adm-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
          <span><strong>{selectedIds.length}</strong> selected</span>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => handleBulkAction('published')}>
            Publish
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => handleBulkAction('draft')}>
            Set Draft
          </button>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => handleBulkAction('delete')}>
            Delete Selected
          </button>
        </div>
      )}

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  aria-label="Select all"
                  checked={filtered.length > 0 && selectedIds.length === filtered.length}
                  onChange={(e) =>
                    setSelectedIds(e.target.checked ? filtered.map((p) => p.id) : [])
                  }
                />
              </th>
              <th>Piece</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td data-label="Select">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(p.id)}
                    onChange={() => toggleSelect(p.id)}
                    aria-label={`Select ${p.name}`}
                  />
                </td>
                <td data-label="Piece">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <img src={p.images?.[0]} alt="" style={{ width: 46, height: 38, objectFit: 'cover' }} />
                    <div>
                      <strong>{p.name}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--adm-muted)' }}>{p.sku}</div>
                    </div>
                  </div>
                </td>
                <td data-label="Category">{p.category}</td>
                <td data-label="Price">{formatCurrency(p.salePrice || p.price, settings.currency)}</td>
                <td data-label="Stock">{p.stock}</td>
                <td data-label="Status">
                  <span className={`badge ${p.status === 'published' ? 'badge--olive' : 'badge--linen'}`}>
                    {p.status}
                  </span>
                </td>
                <td data-label="Actions">
                  <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
                    <button
                      type="button"
                      className="btn--icon"
                      aria-label={`Edit ${p.name}`}
                      onClick={() => {
                        setEditing(p);
                        setDrawerOpen(true);
                      }}
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn--icon"
                      aria-label={`Duplicate ${p.name}`}
                      onClick={() => {
                        duplicateProduct(p.id);
                        notify('Product duplicated as draft.');
                      }}
                    >
                      <Copy size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn--icon"
                      aria-label={`Delete ${p.name}`}
                      onClick={() => {
                        if (window.confirm(`Delete "${p.name}"?`)) {
                          deleteProduct(p.id);
                          notify('Product deleted.');
                        }
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminProductDrawer
        open={drawerOpen}
        initialProduct={editing}
        categories={categories}
        onClose={() => {
          setDrawerOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}
