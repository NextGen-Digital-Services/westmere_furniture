import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatDate } from '../utils/format';

export function AdminCustomers() {
  const { customers, orders, settings } = useStore();
  const [selected, setSelected] = useState(null);

  const getCustomerOrders = (email) =>
    orders.filter((o) => o.customerEmail.toLowerCase() === email.toLowerCase());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Customers — Admin — {settings.brandName}</title>
      </Helmet>

      <div>
        <span className="eyebrow">Directory</span>
        <h1 className="display-title">Customers ({customers.length})</h1>
      </div>

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>City</th>
              <th>Orders</th>
              <th>Lifetime Spend</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => {
              const custOrders = getCustomerOrders(c.email);
              const spend = custOrders.reduce((s, o) => s + (o.total || 0), 0);
              return (
                <tr key={c.id}>
                  <td data-label="Customer"><strong>{c.name}</strong></td>
                  <td data-label="Contact">{c.email}<br /><span style={{ fontSize: '0.78rem', color: 'var(--adm-muted)' }}>{c.phone}</span></td>
                  <td data-label="City">{c.city || '—'}</td>
                  <td data-label="Orders">{custOrders.length}</td>
                  <td data-label="Spend">{formatCurrency(spend, settings.currency)}</td>
                  <td data-label="Details">
                    <button type="button" className="btn btn--outline btn--sm" onClick={() => setSelected(c)}>
                      Order History
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selected && (
        <>
          <div className="drawer-backdrop" onClick={() => setSelected(null)} />
          <div className="modal-center">
            <div className="modal-card" style={{ padding: '1.5rem', backgroundColor: 'var(--adm-surface)', color: 'var(--adm-text)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem' }}>{selected.name}</h2>
                  <span style={{ fontSize: '0.84rem', color: 'var(--adm-muted)' }}>{selected.email} · {selected.phone}</span>
                </div>
                <button type="button" className="btn--icon" onClick={() => setSelected(null)} aria-label="Close">
                  <X size={18} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {getCustomerOrders(selected.email).length === 0 ? (
                  <p style={{ color: 'var(--adm-muted)' }}>No orders recorded.</p>
                ) : (
                  getCustomerOrders(selected.email).map((o) => (
                    <div key={o.id} style={{ padding: '0.75rem', border: '1px solid var(--adm-border)', display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <strong>{o.id}</strong> · {formatDate(o.createdAt)}
                        <div style={{ fontSize: '0.8rem', color: 'var(--adm-muted)' }}>{o.status}</div>
                      </div>
                      <strong>{formatCurrency(o.total, settings.currency)}</strong>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
