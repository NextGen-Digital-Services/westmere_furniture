import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Trash2, Upload } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { compressImageFile } from '../utils/imageCompress';
import { slugify } from '../utils/format';

export function AdminCategories() {
  const { categories, saveCategory, deleteCategory, settings } = useStore();
  const { notify } = useToast();
  const [form, setForm] = useState({
    id: '',
    name: '',
    description: '',
    image: '/images/products/curva-boucle-sectional-sofa.png',
    order: categories.length + 1
  });

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await compressImageFile(file);
      setForm((f) => ({ ...f, image: url }));
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    saveCategory({
      ...form,
      slug: slugify(form.name),
      order: Number(form.order) || 1
    });
    notify(form.id ? 'Category updated.' : 'Category created.');
    setForm({
      id: '',
      name: '',
      description: '',
      image: '/images/products/curva-boucle-sectional-sofa.png',
      order: categories.length + 2
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Categories — Admin — {settings.brandName}</title>
      </Helmet>

      <div>
        <span className="eyebrow">Collections</span>
        <h1 className="display-title">Categories & Collections</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem', alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>{form.id ? 'Edit Category' : 'Add Category'}</h2>
          <div className="field">
            <label className="field__label">Name</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="field">
            <label className="field__label">Description</label>
            <textarea className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Display Order</label>
            <input type="number" className="input" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Cover Image</label>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              <img src={form.image} alt="" style={{ width: 64, height: 48, objectFit: 'cover' }} />
              <label className="btn btn--outline btn--sm">
                <Upload size={14} /> Upload
                <input type="file" accept="image/*" hidden onChange={handleImage} />
              </label>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn--primary btn--sm">
              <Plus size={14} /> {form.id ? 'Update' : 'Save Category'}
            </button>
            {form.id && (
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setForm({ id: '', name: '', description: '', image: '/images/products/curva-boucle-sectional-sofa.png', order: categories.length + 1 })}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Existing Categories ({categories.length})</h2>
          {categories.map((cat) => (
            <div
              key={cat.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                paddingBlock: '0.6rem',
                borderBottom: '1px solid var(--adm-border)'
              }}
            >
              <img src={cat.image} alt="" style={{ width: 54, height: 42, objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <strong>{cat.name}</strong>
                <div style={{ fontSize: '0.76rem', color: 'var(--adm-muted)' }}>Order: {cat.order}</div>
              </div>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => setForm(cat)}>
                Edit
              </button>
              <button
                type="button"
                className="btn--icon"
                aria-label={`Delete ${cat.name}`}
                onClick={() => {
                  if (window.confirm(`Delete category "${cat.name}"?`)) {
                    deleteCategory(cat.id);
                    notify('Category deleted.');
                  }
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
