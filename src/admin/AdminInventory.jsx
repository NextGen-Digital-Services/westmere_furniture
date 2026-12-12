import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../utils/format';

export function AdminInventory() {
  const { products, stockLog, settings, adjustStock, updateSettings } = useStore();
  const { notify } = useToast();
  const [reason, setReason] = useState('Workshop restock');

  const threshold = Number(settings.lowStockThreshold) || 4;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Inventory — Admin — {settings.brandName}</title>
      </Helmet>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Warehouse & Workshop</span>
          <h1 className="display-title">Inventory Control</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <label className="field__label">Low-Stock Threshold</label>
          <input
            type="number"
            className="input"
            style={{ width: 84 }}
            value={threshold}
            onChange={(e) => updateSettings({ lowStockThreshold: Number(e.target.value) || 1 })}
          />
        </div>
      </div>

      <div className="adm-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
        <span className="field__label">Adjustment Reason:</span>
        <input
          className="input"
          style={{ maxWidth: '320px' }}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </div>

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Piece</th>
              <th>SKU</th>
              <th>Current Stock</th>
              <th>Status</th>
              <th>Quick Adjust</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const isLow = (p.stock || 0) <= threshold;
              return (
                <tr key={p.id}>
                  <td data-label="Piece"><strong>{p.name}</strong></td>
                  <td data-label="SKU">{p.sku}</td>
                  <td data-label="Stock"><strong>{p.stock}</strong></td>
                  <td data-label="Status">
                    <span className={`badge ${p.stock === 0 ? 'badge--danger' : isLow ? 'badge--terracotta' : 'badge--olive'}`}>
                      {p.stock === 0 ? 'Out' : isLow ? 'Low Stock' : 'Healthy'}
                    </span>
                  </td>
                  <td data-label="Adjust">
                    <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className="btn--icon"
                        aria-label={`Decrease stock for ${p.name}`}
                        onClick={() => {
                          adjustStock(p.id, -1, reason || 'Manual decrease');
                          notify(`Stock decreased for ${p.name}`);
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn--icon"
                        aria-label={`Increase stock for ${p.name}`}
                        onClick={() => {
                          adjustStock(p.id, 1, reason || 'Manual restock');
                          notify(`Stock increased for ${p.name}`);
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="adm-card">
        <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Stock Movement Log</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '260px', overflowY: 'auto' }}>
          {stockLog.map((log) => (
            <div
              key={log.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '1rem',
                fontSize: '0.84rem',
                paddingBlock: '0.45rem',
                borderBottom: '1px solid var(--adm-border)'
              }}
            >
              <span>
                <strong>{log.productName}</strong> — {log.reason}
              </span>
              <span>
                {log.delta > 0 ? `+${log.delta}` : log.delta} (New: {log.newStock}) · {formatDate(log.createdAt)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
