import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Download, Printer, Eye, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency, formatDate, downloadCsv } from '../utils/format';

const ORDER_STATUSES = ['Placed', 'Confirmed', 'In Production', 'Dispatched', 'Delivered'];

export function AdminOrders() {
  const { orders, updateOrderStatus, settings } = useStore();
  const { notify } = useToast();
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeOrder, setActiveOrder] = useState(null);

  const filtered = orders.filter(
    (o) => statusFilter === 'All' || o.status === statusFilter
  );

  const handleExport = () => {
    downloadCsv(
      'orders-export.csv',
      ['Order ID', 'Date', 'Customer', 'Email', 'City', 'Status', 'Payment', 'Total'],
      filtered.map((o) => [
        o.id,
        formatDate(o.createdAt),
        o.customerName,
        o.customerEmail,
        o.city,
        o.status,
        o.paymentMethod,
        o.total
      ])
    );
    notify('Orders exported to CSV.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Orders — Admin — {settings.brandName}</title>
      </Helmet>

      <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Fulfilment & Tracking</span>
          <h1 className="display-title">Orders ({orders.length})</h1>
        </div>
        <button type="button" className="btn btn--outline btn--sm" onClick={handleExport}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      <div className="adm-card no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {['All', ...ORDER_STATUSES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`btn btn--sm ${statusFilter === st ? 'btn--walnut' : 'btn--outline'}`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="adm-card adm-table-wrap no-print">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id}>
                <td data-label="Order ID"><strong>{o.id}</strong></td>
                <td data-label="Customer">
                  <div>{o.customerName}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--adm-muted)' }}>{o.city}</div>
                </td>
                <td data-label="Date">{formatDate(o.createdAt)}</td>
                <td data-label="Total"><strong>{formatCurrency(o.total, settings.currency)}</strong></td>
                <td data-label="Status">
                  <select
                    className="select"
                    aria-label={`Status for ${o.id}`}
                    value={o.status}
                    onChange={(e) => {
                      updateOrderStatus(o.id, e.target.value);
                      notify(`${o.id} updated to ${e.target.value}`);
                    }}
                    style={{ width: 'auto', minWidth: '145px' }}
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </td>
                <td data-label="Detail">
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => setActiveOrder(o)}>
                    <Eye size={14} /> View / Invoice
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Detail & Printable Invoice */}
      {activeOrder && (
        <>
          <div className="drawer-backdrop no-print" onClick={() => setActiveOrder(null)} />
          <div className="modal-center">
            <div className="modal-card print-invoice" style={{ padding: '1.75rem', backgroundColor: 'var(--adm-surface)', color: 'var(--adm-text)' }}>
              <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <button type="button" className="btn btn--primary btn--sm" onClick={() => window.print()}>
                  <Printer size={15} /> Print Invoice
                </button>
                <button type="button" className="btn--icon" onClick={() => setActiveOrder(null)} aria-label="Close invoice">
                  <X size={18} />
                </button>
              </div>

              <div style={{ borderBottom: '1px solid var(--adm-border)', paddingBottom: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.75rem' }}>{settings.brandName}</h2>
                  <div style={{ fontSize: '0.84rem', color: 'var(--adm-muted)' }}>{settings.address}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong>INVOICE · {activeOrder.id}</strong>
                  <div style={{ fontSize: '0.84rem' }}>{formatDate(activeOrder.createdAt)}</div>
                </div>
              </div>

              <div style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                <strong>Bill / Ship To:</strong> {activeOrder.customerName} ({activeOrder.customerPhone})<br />
                {activeOrder.address}, {activeOrder.city} – {activeOrder.pincode}<br />
                <strong>Payment:</strong> {activeOrder.paymentMethod} · <strong>Delivery:</strong> {activeOrder.deliveryMethod}
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', marginBottom: '1rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--adm-border)' }}>
                    <th style={{ textAlign: 'left', padding: '0.5rem 0' }}>Item</th>
                    <th style={{ textAlign: 'right', padding: '0.5rem 0' }}>Qty</th>
                    <th style={{ textAlign: 'right', padding: '0.5rem 0' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {activeOrder.items.map((it, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--adm-border)' }}>
                      <td style={{ padding: '0.5rem 0' }}>
                        {it.name} <span style={{ color: 'var(--adm-muted)' }}>({it.variant})</span>
                      </td>
                      <td style={{ textAlign: 'right' }}>{it.qty}</td>
                      <td style={{ textAlign: 'right' }}>{formatCurrency(it.price * it.qty, settings.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem', fontSize: '0.9rem' }}>
                <div>Subtotal: {formatCurrency(activeOrder.subtotal, settings.currency)}</div>
                {activeOrder.discount > 0 && (
                  <div>Discount: -{formatCurrency(activeOrder.discount, settings.currency)}</div>
                )}
                <div>Shipping: {formatCurrency(activeOrder.shipping, settings.currency)}</div>
                <div>Tax: {formatCurrency(activeOrder.tax, settings.currency)}</div>
                <strong style={{ fontSize: '1.1rem', marginTop: '0.25rem' }}>
                  Grand Total: {formatCurrency(activeOrder.total, settings.currency)}
                </strong>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
