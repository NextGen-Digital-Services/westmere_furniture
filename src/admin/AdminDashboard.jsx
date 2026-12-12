import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Plus, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatDate } from '../utils/format';

export function AdminDashboard() {
  const { products, orders, customers, enquiries, settings } = useStore();

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const pendingOrders = orders.filter((o) => o.status !== 'Delivered').length;
  const lowStockItems = products.filter(
    (p) => (p.stock || 0) <= (settings.lowStockThreshold || 4)
  );

  // Compute daily revenue bars from stored orders
  const dailyMap = {};
  orders.forEach((o) => {
    const key = (o.createdAt || '').slice(0, 10) || 'Unknown';
    dailyMap[key] = (dailyMap[key] || 0) + (Number(o.total) || 0);
  });
  const chartPoints = Object.entries(dailyMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-7);
  const maxVal = Math.max(1, ...chartPoints.map(([, v]) => v));

  // Status counts
  const statusList = ['Placed', 'Confirmed', 'In Production', 'Dispatched', 'Delivered'];
  const statusCounts = statusList.map((st) => ({
    status: st,
    count: orders.filter((o) => o.status === st).length
  }));

  // Top products by qty ordered
  const productSales = {};
  orders.forEach((o) => {
    (o.items || []).forEach((it) => {
      productSales[it.name] = (productSales[it.name] || 0) + (it.qty || 1);
    });
  });
  const topProducts = Object.entries(productSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Helmet>
        <title>Admin Dashboard — {settings.brandName}</title>
      </Helmet>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Atelier Overview</span>
          <h1 className="display-title">Dashboard</h1>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <Link to="/admin/products?new=1" className="btn btn--primary btn--sm">
            <Plus size={15} /> Add Product
          </Link>
          <Link to="/admin/orders" className="btn btn--outline btn--sm">
            Manage Orders
          </Link>
          <Link to="/admin/content" className="btn btn--outline btn--sm">
            Edit Hero
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="adm-kpi-grid">
        <div className="adm-card">
          <span className="field__label">Total Revenue</span>
          <div style={{ fontSize: '1.7rem', fontFamily: 'var(--font-display)', marginTop: '0.35rem' }}>
            {formatCurrency(totalRevenue, settings.currency)}
          </div>
        </div>
        <div className="adm-card">
          <span className="field__label">Total Orders</span>
          <div style={{ fontSize: '1.7rem', fontFamily: 'var(--font-display)', marginTop: '0.35rem' }}>
            {orders.length}
          </div>
        </div>
        <div className="adm-card">
          <span className="field__label">In Progress Orders</span>
          <div style={{ fontSize: '1.7rem', fontFamily: 'var(--font-display)', marginTop: '0.35rem', color: 'var(--terracotta)' }}>
            {pendingOrders}
          </div>
        </div>
        <div className="adm-card">
          <span className="field__label">Low Stock Alerts</span>
          <div style={{ fontSize: '1.7rem', fontFamily: 'var(--font-display)', marginTop: '0.35rem', color: lowStockItems.length ? 'var(--danger)' : 'var(--olive)' }}>
            {lowStockItems.length}
          </div>
        </div>
        <div className="adm-card">
          <span className="field__label">Customers / Enquiries</span>
          <div style={{ fontSize: '1.7rem', fontFamily: 'var(--font-display)', marginTop: '0.35rem' }}>
            {customers.length} / {enquiries.length}
          </div>
        </div>
      </div>

      {/* Revenue Chart + Status Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Revenue by Order Date</h2>
          {chartPoints.length === 0 ? (
            <p style={{ color: 'var(--adm-muted)' }}>No orders yet.</p>
          ) : (
            <svg viewBox="0 0 420 180" style={{ width: '100%', height: '180px' }} role="img" aria-label="Revenue bar chart">
              {chartPoints.map(([label, val], idx) => {
                const barWidth = 34;
                const gap = (400 - chartPoints.length * barWidth) / Math.max(1, chartPoints.length + 1);
                const x = 10 + gap * (idx + 1) + idx * barWidth;
                const h = Math.max(8, Math.round((val / maxVal) * 120));
                const y = 142 - h;
                return (
                  <g key={label}>
                    <rect x={x} y={y} width={barWidth} height={h} fill="#B4572F" rx="2" />
                    <text x={x + barWidth / 2} y="164" textAnchor="middle" fontSize="9" fill="#8A7F72">
                      {label.slice(5)}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Orders by Status</h2>
          {statusCounts.map((s) => (
            <div key={s.status} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem' }}>
                <span>{s.status}</span>
                <strong>{s.count}</strong>
              </div>
              <div style={{ height: 6, backgroundColor: 'var(--adm-surface-alt)' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${orders.length ? (s.count / orders.length) * 100 : 0}%`,
                    backgroundColor: 'var(--brass)'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders + Top Products + Low Stock */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.35rem' }}>Recent Orders</h2>
            <Link to="/admin/orders" style={{ fontSize: '0.82rem', color: 'var(--terracotta)' }}>
              All Orders <ArrowRight size={13} style={{ display: 'inline' }} />
            </Link>
          </div>
          {orders.slice(0, 5).map((o) => (
            <div
              key={o.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingBlock: '0.5rem',
                borderBottom: '1px solid var(--adm-border)',
                fontSize: '0.86rem'
              }}
            >
              <div>
                <strong>{o.id}</strong>
                <div style={{ color: 'var(--adm-muted)', fontSize: '0.78rem' }}>
                  {o.customerName} · {formatDate(o.createdAt)}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div>{formatCurrency(o.total, settings.currency)}</div>
                <span className="badge badge--linen">{o.status}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Top Ordered Pieces</h2>
          {topProducts.length === 0 ? (
            <p style={{ color: 'var(--adm-muted)' }}>No order data yet.</p>
          ) : (
            topProducts.map(([name, qty]) => (
              <div
                key={name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingBlock: '0.5rem',
                  borderBottom: '1px solid var(--adm-border)',
                  fontSize: '0.88rem'
                }}
              >
                <span>{name}</span>
                <strong>{qty} sold</strong>
              </div>
            ))
          )}
        </div>

        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.35rem' }}>Low Stock Alerts</h2>
            <Link to="/admin/inventory" style={{ fontSize: '0.82rem', color: 'var(--terracotta)' }}>
              Restock
            </Link>
          </div>
          {lowStockItems.length === 0 ? (
            <p style={{ color: 'var(--olive)' }}>All products above low-stock threshold.</p>
          ) : (
            lowStockItems.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingBlock: '0.5rem',
                  borderBottom: '1px solid var(--adm-border)',
                  fontSize: '0.88rem'
                }}
              >
                <span>{p.name}</span>
                <span className="badge badge--danger">{p.stock} left</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
