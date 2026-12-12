import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useStore } from '../context/StoreContext';
import { MANUFACTURING_STAGES } from '../data/seedData';
import { Reveal } from '../components/Reveal';

export function CraftsmanshipPage() {
  const { settings } = useStore();

  const materials = [
    {
      title: 'Walnut & Honey Solid Timbers',
      detail: 'Selected for natural grain character and matched across doors, wide tabletops, and fluted panels.'
    },
    {
      title: 'Textured Bouclé & Outdoor Cord',
      detail: 'Tactile ivory and oatmeal woven fabrics paired with vertical cord work for airy lounge silhouettes.'
    },
    {
      title: 'Veined Stone & Brushed Brass',
      detail: 'Polished cream-veined marble surfaces and slim brass hardware accents that age with poise.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Craftsmanship & Manufacturing — {settings.brandName}</title>
      </Helmet>

      <section className="section section--walnut">
        <div className="container">
          <span className="eyebrow">Atelier Process</span>
          <h1 className="display-title" style={{ marginTop: '0.45rem', maxWidth: '720px' }}>
            Precision Joinery & <em>Tactile Finishing</em>
          </h1>
          <p style={{ color: 'var(--linen)', opacity: 0.85, maxWidth: '580px', marginTop: '0.85rem' }}>
            Inside our workshop, timber preparation, cabinetry assembly, and hand finishing proceed in unhurried stages to ensure structural integrity and quiet detail.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
          {MANUFACTURING_STAGES.map((stage, idx) => (
            <Reveal key={stage.id}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: 'clamp(1.5rem, 4vw, 3.5rem)',
                  alignItems: 'center'
                }}
              >
                <div
                  className="media-box"
                  style={{ aspectRatio: '4 / 3', order: idx % 2 === 1 ? 2 : 1 }}
                >
                  <img src={stage.image} alt={stage.alt} loading="lazy" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', order: idx % 2 === 1 ? 1 : 2 }}>
                  <span className="section-marker">STAGE {stage.step}</span>
                  <h2 className="display-title">{stage.title}</h2>
                  <p style={{ color: 'var(--stone)', fontSize: '1.02rem' }}>{stage.summary}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--linen">
        <div className="container">
          <div className="section-head">
            <div className="section-head__left">
              <span className="section-marker">MATERIALS</span>
              <h2 className="display-title">Honest <em>Surfaces</em></h2>
            </div>
            <Link to="/custom-furniture" className="btn btn--primary btn--sm">
              Commission Custom Piece
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
            {materials.map((m) => (
              <div key={m.title} className="surface-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.55rem' }}>{m.title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--stone)' }}>{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
