import { Helmet } from 'react-helmet-async';
import { Download } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatDate, downloadCsv } from '../utils/format';

export function AdminSubscribers() {
  const { subscribers, settings } = useStore();
  const { notify } = useToast();

  const handleExport = () => {
    downloadCsv(
      'newsletter-subscribers.csv',
      ['ID', 'Email', 'Subscribed Date'],
      subscribers.map((s) => [s.id, s.email, formatDate(s.subscribedAt)])
    );
    notify('Subscribers exported.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Subscribers — Admin — {settings.brandName}</title>
      </Helmet>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Newsletter</span>
          <h1 className="display-title">Subscribers ({subscribers.length})</h1>
        </div>
        <button type="button" className="btn btn--outline btn--sm" onClick={handleExport}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Subscribed Date</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((s) => (
              <tr key={s.id}>
                <td data-label="Email"><strong>{s.email}</strong></td>
                <td data-label="Date">{formatDate(s.subscribedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
