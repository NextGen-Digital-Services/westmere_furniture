import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';

export function OrderSuccessPage() {
  const { orderId } = useParams();
  const { orders, settings } = useStore();
  const order = orders.find((o) => o.id === orderId);

  return (
    <>
      <Helmet>
        <title>Order Confirmed — {settings.brandName}</title>
      </Helmet>

      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '680px' }}>
          <div className="surface-card" style={{ padding: '2.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <CheckCircle2 size={46} color="var(--olive)" />
            <span className="eyebrow">Demo Order Recorded</span>
            <h1 className="display-title">Thank You for Your Order</h1>
            <p style={{ color: 'var(--stone)' }}>
              Your reference ID is <strong>{orderId}</strong>. You can track production and dispatch progress or update its status inside the Admin Panel.
            </p>

            {order && (
              <div style={{ width: '100%', textAlign: 'left', borderTop: '1px solid var(--border-hairline)', paddingTop: '1rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div><strong>Recipient:</strong> {order.customerName}</div>
                <div><strong>Address:</strong> {order.address}, {order.city} – {order.pincode}</div>
                <div><strong>Payment:</strong> {order.paymentMethod}</div>
                <div><strong>Total:</strong> {formatCurrency(order.total, settings.currency)}</div>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.75rem' }}>
              <Link to={`/track-order?id=${encodeURIComponent(orderId)}`} className="btn btn--primary">
                Track This Order
              </Link>
              <Link to="/shop" className="btn btn--outline">
                Continue Browsing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
