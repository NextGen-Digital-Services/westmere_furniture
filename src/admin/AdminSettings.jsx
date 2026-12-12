import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Upload, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { compressImageFile } from '../utils/imageCompress';

export function AdminSettings() {
  const { settings, updateSettings, resetDemoData } = useStore();
  const { notify } = useToast();
  const [form, setForm] = useState(settings);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const logoUrl = await compressImageFile(file, 480, 0.85);
      setForm((f) => ({ ...f, logoUrl }));
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      gstPercent: Number(form.gstPercent) || 0,
      freeShippingThreshold: Number(form.freeShippingThreshold) || 0,
      shippingFee: Number(form.shippingFee) || 0,
      lowStockThreshold: Number(form.lowStockThreshold) || 1
    });
    notify('Brand & store settings updated.');
  };

  const handleReset = () => {
    if (!window.confirm('Reset all catalog, orders, content, and settings to initial demo data?')) return;
    resetDemoData();
    notify('Demo data restored.');
  };

  return (
    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Helmet>
        <title>Settings — Admin — {settings.brandName}</title>
      </Helmet>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Store Configuration</span>
          <h1 className="display-title">Brand & Settings</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn--outline btn--sm" onClick={handleReset}>
            <RotateCcw size={14} /> Reset Demo Data
          </button>
          <button type="submit" className="btn btn--primary btn--sm">
            Save Settings
          </button>
        </div>
      </div>

      {/* Brand Identity */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ fontSize: '1.35rem' }}>Brand Identity</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
          <div className="field">
            <label className="field__label">Brand Name</label>
            <input className="input" value={form.brandName} onChange={(e) => setForm({ ...form, brandName: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Tagline</label>
            <input className="input" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
          </div>
        </div>
        <div className="field">
          <label className="field__label">Brand Logo (Optional)</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {form.logoUrl && <img src={form.logoUrl} alt="Logo" style={{ height: 38, objectFit: 'contain' }} />}
            <label className="btn btn--outline btn--sm">
              <Upload size={14} /> Upload Logo
              <input type="file" accept="image/*" hidden onChange={handleLogoUpload} />
            </label>
            {form.logoUrl && (
              <button type="button" className="btn btn--outline btn--sm" onClick={() => setForm({ ...form, logoUrl: '' })}>
                Remove Logo
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Contact & Social */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ fontSize: '1.35rem' }}>Contact & Showroom Details</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
          <div className="field">
            <label className="field__label">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">WhatsApp Number (digits with country code)</label>
            <input className="input" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Email</label>
            <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Business Hours</label>
            <input className="input" value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} />
          </div>
        </div>
        <div className="field">
          <label className="field__label">Showroom Address</label>
          <input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
          <div className="field">
            <label className="field__label">Instagram URL</label>
            <input className="input" value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Pinterest URL</label>
            <input className="input" value={form.pinterest} onChange={(e) => setForm({ ...form, pinterest: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Commerce Rules */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ fontSize: '1.35rem' }}>Currency, Shipping & Tax</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.85rem' }}>
          <div className="field">
            <label className="field__label">Currency</label>
            <select className="select" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
          <div className="field">
            <label className="field__label">Tax / GST (%)</label>
            <input type="number" className="input" value={form.gstPercent} onChange={(e) => setForm({ ...form, gstPercent: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Standard Shipping Fee</label>
            <input type="number" className="input" value={form.shippingFee} onChange={(e) => setForm({ ...form, shippingFee: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Free Shipping Threshold</label>
            <input type="number" className="input" value={form.freeShippingThreshold} onChange={(e) => setForm({ ...form, freeShippingThreshold: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Homepage Counters */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ fontSize: '1.35rem' }}>Homepage Counter Figures</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
          {(form.stats || []).map((st, idx) => (
            <div key={st.id} style={{ padding: '0.75rem', border: '1px solid var(--adm-border)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <input
                className="input"
                value={st.label}
                onChange={(e) => {
                  const next = [...form.stats];
                  next[idx] = { ...st, label: e.target.value };
                  setForm({ ...form, stats: next });
                }}
              />
              <input
                type="number"
                className="input"
                value={st.value}
                onChange={(e) => {
                  const next = [...form.stats];
                  next[idx] = { ...st, value: Number(e.target.value) || 0 };
                  setForm({ ...form, stats: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* SEO */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ fontSize: '1.35rem' }}>SEO Metadata</h2>
        <div className="field">
          <label className="field__label">SEO Title</label>
          <input className="input" value={form.seoTitle} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} />
        </div>
        <div className="field">
          <label className="field__label">SEO Description</label>
          <textarea className="textarea" value={form.seoDescription} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
        </div>
      </div>
    </form>
  );
}
