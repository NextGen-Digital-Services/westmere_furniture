import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Circle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatDate } from '../utils/format';

const STEPS = ['Placed', 'Confirmed', 'In Production', 'Dispatched', 'Delivered'];

export function TrackOrderPage() {
  const { orders, settings } = useStore();
  const [searchParams] = useSearchParams();
  const [orderIdInput, setOrderIdInput] = useState(
    searchParams.get('id') || orders[0]?.id || ''
  );
  const [lookupId, setLookupId] = useState(
    searchParams.get('id') || orders[0]?.id || ''
  );

  useEffect(() => {
    const param = searchParams.get('id');
    if (param) {
      setOrderIdInput(param);
      setLookupId(param);
    }
  }, [searchParams]);

  const found = orders.find(
    (o) => o.id.toLowerCase() === lookupId.trim().toLowerCase()
  );
  const activeIdx = found ? Math.max(0, STEPS.indexOf(found.status)) : -1;

  const handleLookup = (e) => {
    e.preventDefault();
    setLookupId(orderIdInput);
  };

  return (
    <>
      <Helmet>
        <title>Track Order — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">Workshop & Freight Status</span>
          <h1 className="display-title" style={{ marginTop: '0.35rem' }}>
            Track Your <em>Order</em>
          </h1>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '880px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <form onSubmit={handleLookup} className="surface-card" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <input
              className="input"
              style={{ flex: '1 1 240px' }}
              placeholder="Enter Order ID (e.g. ORD-DEMO-1041)"
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              aria-label="Order ID"
            />
            <button type="submit" className="btn btn--primary">
              Track Order
            </button>
          </form>

          {/* Quick Sample IDs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--stone)' }}>Recent Order IDs:</span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.id}
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => {
                  setOrderIdInput(o.id);
                  setLookupId(o.id);
                }}
              >
                {o.id}
              </button>
            ))}
          </div>

          {!found ? (
            <div className="surface-card" style={{ padding: '2rem', textAlign: 'center' }}>
              <p style={{ color: 'var(--stone)' }}>No order found matching “{lookupId}”.</p>
            </div>
          ) : (
            <div className="surface-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', borderBottom: '1px solid var(--border-hairline)', paddingBottom: '1rem' }}>
                <div>
                  <span className="eyebrow">Order Reference</span>
                  <h2 style={{ fontSize: '1.65rem' }}>{found.id}</h2>
                  <span style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>
                    Placed {formatDate(found.createdAt)} · {found.customerName}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="badge badge--terracotta">{found.status}</span>
                  <div style={{ marginTop: '0.4rem', fontWeight: 500 }}>
                    {formatCurrency(found.total, settings.currency)}
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                  gap: '0.75rem'
                }}
              >
                {STEPS.map((step, idx) => {
                  const completed = idx <= activeIdx;
                  return (
                    <div
                      key={step}
                      style={{
                        padding: '0.9rem',
                        border: completed ? '1px solid var(--olive)' : '1px solid var(--border-hairline)',
                        backgroundColor: completed ? 'var(--linen)' : 'var(--parchment)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.45rem'
                      }}
                    >
                      {completed ? (
                        <CheckCircle2 size={18} color="var(--olive)" />
                      ) : (
                        <Circle size={18} color="var(--stone)" />
                      )}
                      <span style={{ fontSize: '0.86rem', fontWeight: completed ? 600 : 400 }}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.65rem' }}>Items</h3>
                {found.items.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingBlock: '0.5rem',
                      borderBottom: '1px solid var(--border-hairline)',
                      fontSize: '0.92rem'
                    }}
                  >
                    <span>
                      {item.name} ({item.variant}) × {item.qty}
                    </span>
                    <strong>{formatCurrency(item.price * item.qty, settings.currency)}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
