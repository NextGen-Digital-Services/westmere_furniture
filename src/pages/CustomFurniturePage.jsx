import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Upload, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { compressImageFile } from '../utils/imageCompress';

export function CustomFurniturePage() {
  const { settings, addEnquiry } = useStore();
  const { notify } = useToast();
  const [step, setStep] = useState(1);
  const [submittedId, setSubmittedId] = useState('');
  const [form, setForm] = useState({
    furnitureType: 'Sofa / Sectional',
    dimensions: '',
    material: 'Walnut Wood & Bouclé Fabric',
    budget: '1,00,000 – 2,50,000',
    referenceImage: '',
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 900, 0.72);
      setForm((f) => ({ ...f, referenceImage: compressed }));
      notify('Reference image attached.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@')) {
      notify('Please provide your name and email.', 'error');
      return;
    }
    const created = addEnquiry({
      type: 'Custom Quote',
      ...form
    });
    setSubmittedId(created.id);
    notify('Custom quote request saved.');
  };

  return (
    <>
      <Helmet>
        <title>Custom Furniture Quote — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">Bespoke Commissions</span>
          <h1 className="display-title" style={{ marginTop: '0.35rem' }}>
            Request a <em>Custom Quote</em>
          </h1>
          <p style={{ color: 'var(--stone)', maxWidth: '580px', marginTop: '0.6rem' }}>
            Tailor dimensions, finishes, and layout to fit your interior architecture. Requests appear directly in Admin Enquiries.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container" style={{ maxWidth: '760px' }}>
          {submittedId ? (
            <div className="surface-card" style={{ padding: '2.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <CheckCircle2 size={44} color="var(--olive)" />
              <h2 style={{ fontSize: '1.85rem' }}>Quote Request Received</h2>
              <p style={{ color: 'var(--stone)' }}>
                Reference ID: <strong>{submittedId}</strong>. Our studio team will review your dimensions and respond via email or phone.
              </p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  setSubmittedId('');
                  setStep(1);
                }}
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <div className="surface-card" style={{ padding: 'clamp(1.25rem, 3vw, 2.25rem)' }}>
              {/* Step Indicator */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1.75rem' }}>
                {[
                  [1, '01. Piece & Size'],
                  [2, '02. Material & Budget'],
                  [3, '03. Contact']
                ].map(([num, label]) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setStep(num)}
                    style={{
                      padding: '0.65rem',
                      border: step === num ? '1px solid var(--terracotta)' : '1px solid var(--border-hairline)',
                      backgroundColor: step === num ? 'var(--linen)' : 'var(--parchment)',
                      fontSize: '0.8rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      cursor: 'pointer'
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {step === 1 && (
                  <>
                    <div className="field">
                      <label className="field__label">Furniture Type</label>
                      <select
                        className="select"
                        value={form.furnitureType}
                        onChange={(e) => setForm({ ...form, furnitureType: e.target.value })}
                      >
                        {[
                          'Sofa / Sectional',
                          'Wardrobe / Storage Wall',
                          'Dining Table',
                          'Executive Desk',
                          'Bed Frame',
                          'Lounge Chair / Coffee Table'
                        ].map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label className="field__label">Target Dimensions (W × D × H)</label>
                      <input
                        className="input"
                        placeholder="e.g. 320 cm W × 62 cm D × 250 cm H"
                        value={form.dimensions}
                        onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button type="button" className="btn btn--primary" onClick={() => setStep(2)}>
                        Continue to Materials
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="field">
                      <label className="field__label">Preferred Material & Finish</label>
                      <select
                        className="select"
                        value={form.material}
                        onChange={(e) => setForm({ ...form, material: e.target.value })}
                      >
                        <option>Walnut Wood & Bouclé Fabric</option>
                        <option>Walnut Wood & Brushed Brass / Glass</option>
                        <option>Veined Marble & Walnut Base</option>
                        <option>Solid Honey Wood & Woven Cord</option>
                        <option>Custom Specification (Explain in Notes)</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field__label">Estimated Budget Range ({settings.currency})</label>
                      <select
                        className="select"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      >
                        <option>Under 1,00,000</option>
                        <option>1,00,000 – 2,50,000</option>
                        <option>2,50,000 – 5,00,000</option>
                        <option>Above 5,00,000</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field__label">Reference Sketch or Room Photo (Optional)</label>
                      <label className="btn btn--outline btn--sm" style={{ alignSelf: 'flex-start' }}>
                        <Upload size={15} /> Upload Image
                        <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
                      </label>
                      {form.referenceImage && (
                        <img
                          src={form.referenceImage}
                          alt="Uploaded reference"
                          style={{ width: 140, height: 100, objectFit: 'cover', marginTop: '0.5rem', border: '1px solid var(--border-hairline)' }}
                        />
                      )}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <button type="button" className="btn btn--outline" onClick={() => setStep(1)}>
                        Back
                      </button>
                      <button type="button" className="btn btn--primary" onClick={() => setStep(3)}>
                        Continue to Contact
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="field">
                      <label className="field__label">Your Name</label>
                      <input
                        className="input"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.9rem' }}>
                      <div className="field">
                        <label className="field__label">Email</label>
                        <input
                          type="email"
                          className="input"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="field">
                        <label className="field__label">Phone / WhatsApp</label>
                        <input
                          className="input"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="field">
                      <label className="field__label">Project Notes</label>
                      <textarea
                        className="textarea"
                        placeholder="Describe room layout, doorway clearance, or finish notes..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <button type="button" className="btn btn--outline" onClick={() => setStep(2)}>
                        Back
                      </button>
                      <button type="submit" className="btn btn--primary">
                        Submit Quote Request
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
