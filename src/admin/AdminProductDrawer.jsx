import { useState, useEffect } from 'react';
import { X, Upload, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';
import { compressImageFile } from '../utils/imageCompress';
import { useToast } from '../context/ToastContext';

export function AdminProductDrawer({ open, initialProduct, categories, onClose, onSave }) {
  const { notify } = useToast();
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: categories[0]?.name || 'Sofas',
    price: 95000,
    salePrice: '',
    stock: 5,
    materials: '',
    colours: '',
    dimensions: '',
    description: '',
    images: [],
    featured: false,
    isNew: true,
    bestseller: false,
    status: 'published'
  });

  useEffect(() => {
    if (initialProduct) {
      setForm({
        ...initialProduct,
        salePrice: initialProduct.salePrice ?? '',
        materials: (initialProduct.materials || []).join(', '),
        colours: (initialProduct.colours || []).join(', '),
        images: initialProduct.images || []
      });
    } else {
      setForm({
        name: '',
        sku: `AT-${Date.now().toString().slice(-4)}`,
        category: categories[0]?.name || 'Sofas',
        price: 95000,
        salePrice: '',
        stock: 5,
        materials: 'Walnut Wood',
        colours: 'Natural Walnut',
        dimensions: '180 cm W × 85 cm D × 76 cm H',
        description: '',
        images: ['/images/products/curva-boucle-sectional-sofa.png'],
        featured: false,
        isNew: true,
        bestseller: false,
        status: 'published'
      });
    }
  }, [initialProduct, categories, open]);

  if (!open) return null;

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    try {
      const compressed = await Promise.all(files.map((f) => compressImageFile(f)));
      setForm((prev) => ({ ...prev, images: [...prev.images, ...compressed] }));
      notify(`${compressed.length} image(s) compressed & attached.`);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const moveImage = (idx, dir) => {
    setForm((prev) => {
      const next = [...prev.images];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, images: next };
    });
  };

  const removeImage = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      notify('Product name is required.', 'error');
      return;
    }
    const payload = {
      ...form,
      price: Number(form.price) || 0,
      salePrice: form.salePrice ? Number(form.salePrice) : null,
      stock: Number(form.stock) || 0,
      materials: form.materials
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      colours: form.colours
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      images: form.images.length
        ? form.images
        : ['/images/products/curva-boucle-sectional-sofa.png']
    };
    onSave(payload);
  };

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside
        className="drawer-panel"
        style={{
          width: 'min(540px, 100vw)',
          backgroundColor: 'var(--adm-surface)',
          color: 'var(--adm-text)'
        }}
        aria-label="Product editor"
      >
        <div style={{ padding: '1.15rem 1.35rem', borderBottom: '1px solid var(--adm-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.5rem' }}>
            {initialProduct ? 'Edit Product' : 'New Product'}
          </h2>
          <button type="button" className="btn--icon" onClick={onClose} aria-label="Close drawer">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
          <div className="field">
            <label className="field__label">Product Name</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="field">
              <label className="field__label">SKU</label>
              <input className="input" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            </div>
            <div className="field">
              <label className="field__label">Category</label>
              <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div className="field">
              <label className="field__label">Price</label>
              <input type="number" className="input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            </div>
            <div className="field">
              <label className="field__label">Sale Price</label>
              <input type="number" className="input" placeholder="Optional" value={form.salePrice} onChange={(e) => setForm({ ...form, salePrice: e.target.value })} />
            </div>
            <div className="field">
              <label className="field__label">Stock</label>
              <input type="number" className="input" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
          </div>

          <div className="field">
            <label className="field__label">Materials (comma separated)</label>
            <input className="input" value={form.materials} onChange={(e) => setForm({ ...form, materials: e.target.value })} />
          </div>

          <div className="field">
            <label className="field__label">Colours / Finishes (comma separated)</label>
            <input className="input" value={form.colours} onChange={(e) => setForm({ ...form, colours: e.target.value })} />
          </div>

          <div className="field">
            <label className="field__label">Dimensions</label>
            <input className="input" value={form.dimensions} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} />
          </div>

          <div className="field">
            <label className="field__label">Description</label>
            <textarea className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          {/* Images with upload & reorder */}
          <div className="field">
            <label className="field__label">Images (First is Primary)</label>
            <label className="btn btn--outline btn--sm" style={{ alignSelf: 'flex-start' }}>
              <Upload size={15} /> Upload Image(s)
              <input type="file" accept="image/*" multiple hidden onChange={handleImageUpload} />
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              {form.images.map((src, i) => (
                <div
                  key={`${i}-${src.slice(0, 24)}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.4rem',
                    border: '1px solid var(--adm-border)'
                  }}
                >
                  <img src={src} alt="" style={{ width: 52, height: 42, objectFit: 'cover' }} />
                  <span style={{ flex: 1, fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {src.startsWith('data:') ? `Uploaded Image #${i + 1}` : src}
                  </span>
                  <button type="button" className="btn--icon" onClick={() => moveImage(i, -1)} aria-label="Move up">
                    <ArrowUp size={14} />
                  </button>
                  <button type="button" className="btn--icon" onClick={() => moveImage(i, 1)} aria-label="Move down">
                    <ArrowDown size={14} />
                  </button>
                  <button type="button" className="btn--icon" onClick={() => removeImage(i)} aria-label="Remove image">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
              <span>Featured</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <input type="checkbox" checked={form.isNew} onChange={(e) => setForm({ ...form, isNew: e.target.checked })} />
              <span>New Arrival</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <input type="checkbox" checked={form.bestseller} onChange={(e) => setForm({ ...form, bestseller: e.target.checked })} />
              <span>Bestseller</span>
            </label>
          </div>

          <div className="field">
            <label className="field__label">Visibility Status</label>
            <select className="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="published">Published (Visible in Shop)</option>
              <option value="draft">Draft (Hidden)</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <button type="submit" className="btn btn--primary" style={{ flex: 1 }}>
              Save Product
            </button>
            <button type="button" className="btn btn--outline" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </aside>
    </>
  );
}
