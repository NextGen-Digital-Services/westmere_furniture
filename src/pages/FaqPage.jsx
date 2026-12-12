import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function FaqPage() {
  const { settings } = useStore();
  const [openId, setOpenId] = useState(settings.faqs?.[0]?.id || null);

  return (
    <>
      <Helmet>
        <title>FAQ — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">Client Information</span>
          <h1 className="display-title" style={{ marginTop: '0.35rem' }}>
            Frequently Asked <em>Questions</em>
          </h1>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {(settings.faqs || []).map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="surface-card">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  style={{
                    width: '100%',
                    padding: '1.15rem 1.25rem',
                    background: 'transparent',
                    border: 0,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem'
                  }}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>
                {isOpen && (
                  <div style={{ padding: '0 1.25rem 1.25rem', color: 'var(--stone)', borderTop: '1px solid var(--border-hairline)', paddingTop: '0.9rem' }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
