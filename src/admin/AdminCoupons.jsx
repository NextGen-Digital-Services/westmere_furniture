import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/format';

export function AdminCoupons() {
  const { coupons, saveCoupon, deleteCoupon, settings } = useStore();
  const { notify } = useToast();
  const [form, setForm] = useState({
    code: '',
    type: 'percent',
    value: 10,
    minOrder: 25000,
    expiry: '2027-12-31',
    active: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    saveCoupon({
      ...form,
      value: Number(form.value) || 0,
      minOrder: Number(form.minOrder) || 0
    });
    notify(`Coupon ${form.code.toUpperCase()} saved.`);
    setForm({ code: '', type: 'percent', value: 10, minOrder: 25000, expiry: '2027-12-31', active: true });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Coupons — Admin — {settings.brandName}</title>
      </Helmet>

      <div>
        <span className="eyebrow">Promotions</span>
        <h1 className="display-title">Coupons & Discounts</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem', alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Create Coupon</h2>
          <div className="field">
            <label className="field__label">Code</label>
            <input className="input" placeholder="e.g. MILANO15" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="field">
              <label className="field__label">Type</label>
              <select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="percent">Percent (%)</option>
                <option value="flat">Flat Amount</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label">Value</label>
              <input type="number" className="input" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} required />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="field">
              <label className="field__label">Minimum Order</label>
              <input type="number" className="input" value={form.minOrder} onChange={(e) => setForm({ ...form, minOrder: e.target.value })} />
            </div>
            <div className="field">
              <label className="field__label">Expiry Date</label>
              <input type="date" className="input" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn btn--primary btn--sm">
            <Plus size={14} /> Save Coupon
          </button>
        </form>

        <div className="adm-card adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Min Order</th>
                <th>Active</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td data-label="Code"><strong>{c.code}</strong></td>
                  <td data-label="Discount">
                    {c.type === 'percent' ? `${c.value}%` : formatCurrency(c.value, settings.currency)}
                  </td>
                  <td data-label="Min Order">{formatCurrency(c.minOrder, settings.currency)}</td>
                  <td data-label="Active">
                    <button
                      type="button"
                      className={`btn btn--sm ${c.active ? 'btn--walnut' : 'btn--outline'}`}
                      onClick={() => saveCoupon({ ...c, active: !c.active })}
                    >
                      {c.active ? 'Active' : 'Paused'}
                    </button>
                  </td>
                  <td data-label="Delete">
                    <button
                      type="button"
                      className="btn--icon"
                      aria-label={`Delete ${c.code}`}
                      onClick={() => {
                        deleteCoupon(c.id);
                        notify('Coupon deleted.');
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
