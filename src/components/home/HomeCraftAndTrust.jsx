import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Truck, Compass, Wrench } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { MANUFACTURING_STAGES } from '../../data/seedData';
import { Reveal } from '../Reveal';
import { useCounter } from '../../hooks/useCounter';
import { useScrollReveal } from '../../hooks/useScrollReveal';

function StatCounter({ stat, active }) {
  const count = useCounter(stat.value, active);
  return (
    <div
      style={{
        padding: '1.5rem',
        border: '1px solid rgba(176,141,87,0.3)',
        backgroundColor: 'var(--espresso)'
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)',
          color: 'var(--brass)',
          lineHeight: 1
        }}
      >
        {count}
      </div>
      <div
        style={{
          marginTop: '0.45rem',
          fontSize: '0.76rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'var(--ivory)'
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export function HomeCraftAndTrust() {
  const { settings, products, addSubscriber } = useStore();
  const { notify } = useToast();
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal();
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [email, setEmail] = useState('');

  const testimonials = settings.testimonials || [];
  const activeTestimonial = testimonials[testimonialIdx] || testimonials[0];

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      notify('Please enter a valid email address.', 'error');
      return;
    }
    const added = addSubscriber(email);
    notify(added ? 'Thank you for subscribing.' : 'Email is already subscribed.');
    setEmail('');
  };

  const pillars = [
    {
      icon: Compass,
      title: 'Made-to-Order Precision',
      desc: 'Proportions, timber finishes, and upholstery fabrics can be tailored to suit your architectural floor plan.'
    },
    {
      icon: ShieldCheck,
      title: 'Selected Materials',
      desc: 'Grain-matched walnut, tactile bouclé upholstery, veined stone tops, and brushed brass hardware.'
    },
    {
      icon: Truck,
      title: 'Scheduled Delivery',
      desc: 'Protected crating and coordinated room-of-choice placement with careful alignment on site.'
    },
    {
      icon: Wrench,
      title: 'After-Sales Care',
      desc: 'Practical care guidance and responsive workshop support long after your piece arrives.'
    }
  ];

  return (
    <>
      {/* 04 / Craftsmanship Strip */}
      <section className="section section--walnut">
        <div className="container">
          <div className="section-head" style={{ borderBottomColor: 'rgba(176,141,87,0.3)' }}>
            <div className="section-head__left">
              <span className="section-marker">04 / THE WORKSHOP</span>
              <h2 className="display-title">
                From Raw Timber to <em>Finished Room</em>
              </h2>
              <p style={{ color: 'var(--linen)', opacity: 0.85 }}>
                Every piece passes through four deliberate workshop stages before leaving our floor.
              </p>
            </div>
            <Link to="/craftsmanship" className="btn btn--outline-light btn--sm">
              View Manufacturing <ArrowRight size={15} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {MANUFACTURING_STAGES.map((stage, idx) => (
              <Reveal key={stage.id} delay={idx * 0.06}>
                <div
                  style={{
                    backgroundColor: 'var(--espresso)',
                    border: '1px solid rgba(176,141,87,0.28)',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%'
                  }}
                >
                  <div className="media-box" style={{ aspectRatio: '4 / 3' }}>
                    <img src={stage.image} alt={stage.alt} loading="lazy" />
                  </div>
                  <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    <span className="eyebrow">{stage.step}</span>
                    <h3 style={{ fontSize: '1.35rem', color: 'var(--ivory)' }}>{stage.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--linen)', opacity: 0.82 }}>
                      {stage.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Admin-Editable Counters */}
          <div
            ref={statsRef}
            style={{
              marginTop: '2.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem'
            }}
          >
            {(settings.stats || []).map((stat) => (
              <StatCounter key={stat.id} stat={stat} active={statsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* 05 / Why Choose Us */}
      <section className="section section--ivory">
        <div className="container">
          <div className="section-head">
            <div className="section-head__left">
              <span className="section-marker">05 / ATELIER STANDARD</span>
              <h2 className="display-title">
                Built on Honest <em>Fundamentals</em>
              </h2>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={idx * 0.05}>
                  <div
                    className="surface-card"
                    style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    <Icon size={22} color="var(--terracotta)" />
                    <h3 style={{ fontSize: '1.35rem' }}>{p.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--stone)' }}>{p.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 / Testimonials Slider */}
      {activeTestimonial && (
        <section className="section section--linen">
          <div className="container" style={{ maxWidth: '880px', textAlign: 'center' }}>
            <span className="section-marker">06 / CLIENT IMPRESSIONS (DEMO)</span>
            <blockquote
              style={{
                margin: '1.5rem 0 1.25rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.45rem, 2.4vw, 2.2rem)',
                fontStyle: 'italic',
                lineHeight: 1.32,
                color: 'var(--walnut)'
              }}
            >
              “{activeTestimonial.quote}”
            </blockquote>
            <div style={{ fontSize: '0.88rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {activeTestimonial.author}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--stone)', marginBottom: '1.5rem' }}>
              {activeTestimonial.location}
            </div>
            <div style={{ display: 'inline-flex', gap: '0.6rem' }}>
              <button
                type="button"
                className="btn--icon"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="btn--icon"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIdx((i) => (i + 1) % testimonials.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 07 / Studio Gallery */}
      <section className="section section--ivory">
        <div className="container">
          <div className="section-head">
            <div className="section-head__left">
              <span className="section-marker">07 / STUDIO GALLERY</span>
              <h2 className="display-title">
                Inside Completed <em>Spaces</em>
              </h2>
            </div>
            <Link to="/shop" className="btn btn--outline btn--sm">
              Shop the Look
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))',
              gap: '0.75rem'
            }}
          >
            {products.slice(0, 10).map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.slug}`}
                className="media-box"
                style={{ aspectRatio: '1 / 1' }}
                aria-label={`View ${p.name}`}
              >
                <img src={p.images?.[0]} alt={p.name} loading="lazy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter + Final CTA */}
      <section className="section section--linen" style={{ borderTop: '1px solid var(--border-hairline)' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <span className="eyebrow">Atelier Dispatch</span>
            <h2 className="display-title">
              Receive New <em>Releases</em>
            </h2>
            <p style={{ color: 'var(--stone)', maxWidth: '460px' }}>
              Join our studio mailing list for collection notes and private viewing invitations.
            </p>
            <form onSubmit={handleNewsletter} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', maxWidth: '440px' }}>
              <input
                type="email"
                className="input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Newsletter email"
                style={{ flex: '1 1 210px' }}
              />
              <button type="submit" className="btn btn--walnut">
                Subscribe
              </button>
            </form>
          </div>

          <div
            style={{
              backgroundColor: 'var(--walnut)',
              color: 'var(--ivory)',
              padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
              border: '1px solid var(--brass)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem'
            }}
          >
            <span className="eyebrow">Bespoke Commissions</span>
            <h3 style={{ fontSize: '1.9rem' }}>Need Custom Dimensions?</h3>
            <p style={{ color: 'var(--linen)', opacity: 0.86 }}>
              Specify your wall span, timber preference, and reference imagery for a tailored studio quote.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.35rem' }}>
              <Link to="/custom-furniture" className="btn btn--primary">
                Request a Quote
              </Link>
              <Link to="/contact" className="btn btn--outline-light">
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
