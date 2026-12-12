import { Helmet } from 'react-helmet-async';
import { Download } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency, downloadCsv } from '../utils/format';

export function AdminReports() {
  const { orders, products, settings } = useStore();
  const { notify } = useToast();

  // Sales by Category
  const catRevenue = {};
  orders.forEach((o) => {
    (o.items || []).forEach((it) => {
      const prod = products.find((p) => p.id === it.productId);
      const cat = prod?.category || 'Other';
      catRevenue[cat] = (catRevenue[cat] || 0) + (it.price || 0) * (it.qty || 1);
    });
  });

  // Sales by Month
  const monthRevenue = {};
  orders.forEach((o) => {
    const month = (o.createdAt || '').slice(0, 7) || 'Unknown';
    monthRevenue[month] = (monthRevenue[month] || 0) + (o.total || 0);
  });

  const catEntries = Object.entries(catRevenue).sort((a, b) => b[1] - a[1]);
  const maxCat = Math.max(1, ...catEntries.map(([, v]) => v));

  const exportReport = () => {
    downloadCsv(
      'sales-by-category.csv',
      ['Category', 'Revenue'],
      catEntries.map(([cat, rev]) => [cat, rev])
    );
    notify('Sales report exported.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Reports — Admin — {settings.brandName}</title>
      </Helmet>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Analytics</span>
          <h1 className="display-title">Sales Reports</h1>
        </div>
        <button type="button" className="btn btn--outline btn--sm" onClick={exportReport}>
          <Download size={15} /> Export Category CSV
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Revenue by Category</h2>
          {catEntries.length === 0 ? (
            <p style={{ color: 'var(--adm-muted)' }}>No sales data yet.</p>
          ) : (
            catEntries.map(([cat, rev]) => (
              <div key={cat} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span>{cat}</span>
                  <strong>{formatCurrency(rev, settings.currency)}</strong>
                </div>
                <div style={{ height: 8, backgroundColor: 'var(--adm-surface-alt)' }}>
                  <div style={{ height: '100%', width: `${(rev / maxCat) * 100}%`, backgroundColor: 'var(--terracotta)' }} />
                </div>
              </div>
            ))
          )}
        </div>

        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Revenue by Period (Month)</h2>
          {Object.entries(monthRevenue).map(([month, rev]) => (
            <div
              key={month}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingBlock: '0.5rem',
                borderBottom: '1px solid var(--adm-border)'
              }}
            >
              <span>{month}</span>
              <strong>{formatCurrency(rev, settings.currency)}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
