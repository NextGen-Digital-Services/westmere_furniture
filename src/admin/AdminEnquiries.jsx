import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../utils/format';

export function AdminEnquiries() {
  const { enquiries, updateEnquiry, settings } = useStore();
  const { notify } = useToast();
  const [filterType, setFilterType] = useState('All');

  const filtered = enquiries.filter(
    (e) => filterType === 'All' || e.type === filterType
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Enquiries — Admin — {settings.brandName}</title>
      </Helmet>

      <div>
        <span className="eyebrow">Leads & Custom Quotes</span>
        <h1 className="display-title">Enquiries ({enquiries.length})</h1>
      </div>

      <div className="adm-card" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {['All', 'Custom Quote', 'Contact'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterType(t)}
            className={`btn btn--sm ${filterType === t ? 'btn--walnut' : 'btn--outline'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filtered.map((enq) => (
          <div key={enq.id} className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center' }}>
              <div>
                <span className="badge badge--linen" style={{ marginRight: '0.5rem' }}>{enq.type}</span>
                <strong>{enq.name}</strong> · <span style={{ color: 'var(--adm-muted)', fontSize: '0.84rem' }}>{enq.email} · {enq.phone}</span>
                <div style={{ fontSize: '0.76rem', color: 'var(--adm-muted)', marginTop: '0.2rem' }}>
                  {enq.id} · {formatDate(enq.createdAt)}
                </div>
              </div>

              <select
                className="select"
                style={{ width: 'auto' }}
                value={enq.status}
                onChange={(e) => {
                  updateEnquiry(enq.id, { status: e.target.value });
                  notify(`Enquiry marked ${e.target.value}`);
                }}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {enq.type === 'Custom Quote' && (
              <div style={{ fontSize: '0.86rem', color: 'var(--adm-muted)', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <span><strong>Piece:</strong> {enq.furnitureType}</span>
                <span><strong>Dimensions:</strong> {enq.dimensions || '—'}</span>
                <span><strong>Material:</strong> {enq.material || '—'}</span>
                <span><strong>Budget:</strong> {enq.budget || '—'}</span>
              </div>
            )}

            <p style={{ fontSize: '0.92rem' }}>{enq.message}</p>

            {enq.referenceImage && (
              <img
                src={enq.referenceImage}
                alt="Client reference"
                style={{ width: 140, height: 100, objectFit: 'cover', border: '1px solid var(--adm-border)' }}
              />
            )}

            <div className="field">
              <label className="field__label">Internal Reply / Follow-up Notes</label>
              <input
                className="input"
                placeholder="Add internal studio note..."
                value={enq.notes || ''}
                onChange={(e) => updateEnquiry(enq.id, { notes: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
