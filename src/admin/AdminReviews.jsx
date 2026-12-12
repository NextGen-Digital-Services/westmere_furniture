import { Helmet } from 'react-helmet-async';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../utils/format';

export function AdminReviews() {
  const { reviews, products, updateReviewStatus, settings } = useStore();
  const { notify } = useToast();

  const getProdName = (id) => products.find((p) => p.id === id)?.name || id;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Helmet>
        <title>Reviews — Admin — {settings.brandName}</title>
      </Helmet>

      <div>
        <span className="eyebrow">Moderation</span>
        <h1 className="display-title">Client Reviews ({reviews.length})</h1>
      </div>

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Piece</th>
              <th>Author</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td data-label="Piece"><strong>{getProdName(r.productId)}</strong></td>
                <td data-label="Author">
                  {r.author}
                  <div style={{ fontSize: '0.75rem', color: 'var(--adm-muted)' }}>{formatDate(r.createdAt)}</div>
                </td>
                <td data-label="Rating">{r.rating} / 5</td>
                <td data-label="Comment" style={{ maxWidth: '300px' }}>{r.comment}</td>
                <td data-label="Status">
                  <span className={`badge ${r.status === 'approved' ? 'badge--olive' : 'badge--linen'}`}>
                    {r.status}
                  </span>
                </td>
                <td data-label="Action">
                  <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => {
                        updateReviewStatus(r.id, 'approved');
                        notify('Review approved.');
                      }}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => {
                        updateReviewStatus(r.id, 'hidden');
                        notify('Review hidden.');
                      }}
                    >
                      Hide
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
