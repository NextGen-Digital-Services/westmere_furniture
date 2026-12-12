import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Trash2, Upload } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { compressImageFile } from '../utils/imageCompress';
import { generateId } from '../utils/format';

export function AdminContent() {
  const { settings, updateSettings, products } = useStore();
  const { notify } = useToast();

  const [hero, setHero] = useState(settings.hero);
  const [announcementBar, setAnnouncementBar] = useState(settings.announcementBar || '');
  const [testimonials, setTestimonials] = useState(settings.testimonials || []);
  const [faqs, setFaqs] = useState(settings.faqs || []);

  const handleHeroUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const img = await compressImageFile(file);
      setHero((h) => ({ ...h, image: img }));
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const saveAll = (e) => {
    e.preventDefault();
    updateSettings({ hero, announcementBar, testimonials, faqs });
    notify('Homepage & editorial content updated.');
  };

  return (
    <form onSubmit={saveAll} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Helmet>
        <title>Homepage & Content — Admin — {settings.brandName}</title>
      </Helmet>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
          <span className="eyebrow">Content Manager</span>
          <h1 className="display-title">Homepage & Editorial</h1>
        </div>
        <button type="submit" className="btn btn--primary">
          Save All Content
        </button>
      </div>

      {/* Announcement Bar */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <h2 style={{ fontSize: '1.35rem' }}>Top Announcement Banner</h2>
        <input
          className="input"
          value={announcementBar}
          onChange={(e) => setAnnouncementBar(e.target.value)}
          placeholder="Leave empty to hide banner"
        />
      </div>

      {/* Hero Section */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ fontSize: '1.35rem' }}>Hero Banner</h2>
        <div className="field">
          <label className="field__label">Eyebrow Label</label>
          <input className="input" value={hero.eyebrow} onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
          <div className="field">
            <label className="field__label">Headline Line 1</label>
            <input className="input" value={hero.headlineLine1} onChange={(e) => setHero({ ...hero, headlineLine1: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Headline Line 2</label>
            <input className="input" value={hero.headlineLine2} onChange={(e) => setHero({ ...hero, headlineLine2: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Headline Italic Emphasis</label>
            <input className="input" value={hero.headlineItalic} onChange={(e) => setHero({ ...hero, headlineItalic: e.target.value })} />
          </div>
        </div>
        <div className="field">
          <label className="field__label">Subtext</label>
          <textarea className="textarea" value={hero.subtext} onChange={(e) => setHero({ ...hero, subtext: e.target.value })} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div className="field">
            <label className="field__label">Primary CTA Text</label>
            <input className="input" value={hero.ctaText} onChange={(e) => setHero({ ...hero, ctaText: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">CTA Link</label>
            <input className="input" value={hero.ctaLink} onChange={(e) => setHero({ ...hero, ctaLink: e.target.value })} />
          </div>
        </div>
        <div className="field">
          <label className="field__label">Hero Image (Choose from catalog or upload)</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <img src={hero.image} alt="Hero preview" style={{ width: 96, height: 64, objectFit: 'cover' }} />
            <select className="select" style={{ maxWidth: 260 }} value={hero.image} onChange={(e) => setHero({ ...hero, image: e.target.value })}>
              {products.map((p) => (
                <option key={p.id} value={p.images?.[0]}>{p.name}</option>
              ))}
            </select>
            <label className="btn btn--outline btn--sm">
              <Upload size={14} /> Upload Custom
              <input type="file" accept="image/*" hidden onChange={handleHeroUpload} />
            </label>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.35rem' }}>Testimonials</h2>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() =>
              setTestimonials((t) => [
                ...t,
                { id: generateId('TEST'), quote: '', author: '', location: '' }
              ])
            }
          >
            <Plus size={14} /> Add
          </button>
        </div>
        {testimonials.map((item, idx) => (
          <div key={item.id} style={{ padding: '0.85rem', border: '1px solid var(--adm-border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <textarea
              className="textarea"
              placeholder="Quote"
              value={item.quote}
              onChange={(e) => {
                const next = [...testimonials];
                next[idx] = { ...item, quote: e.target.value };
                setTestimonials(next);
              }}
            />
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <input
                className="input"
                style={{ flex: 1 }}
                placeholder="Author"
                value={item.author}
                onChange={(e) => {
                  const next = [...testimonials];
                  next[idx] = { ...item, author: e.target.value };
                  setTestimonials(next);
                }}
              />
              <input
                className="input"
                style={{ flex: 1 }}
                placeholder="Location"
                value={item.location}
                onChange={(e) => {
                  const next = [...testimonials];
                  next[idx] = { ...item, location: e.target.value };
                  setTestimonials(next);
                }}
              />
              <button
                type="button"
                className="btn--icon"
                aria-label="Delete testimonial"
                onClick={() => setTestimonials(testimonials.filter((_, i) => i !== idx))}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FAQs */}
      <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.35rem' }}>FAQs</h2>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() =>
              setFaqs((list) => [...list, { id: generateId('FAQ'), question: '', answer: '' }])
            }
          >
            <Plus size={14} /> Add FAQ
          </button>
        </div>
        {faqs.map((f, idx) => (
          <div key={f.id} style={{ padding: '0.85rem', border: '1px solid var(--adm-border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                className="input"
                placeholder="Question"
                value={f.question}
                onChange={(e) => {
                  const next = [...faqs];
                  next[idx] = { ...f, question: e.target.value };
                  setFaqs(next);
                }}
              />
              <button
                type="button"
                className="btn--icon"
                aria-label="Delete FAQ"
                onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <textarea
              className="textarea"
              placeholder="Answer"
              value={f.answer}
              onChange={(e) => {
                const next = [...faqs];
                next[idx] = { ...f, answer: e.target.value };
                setFaqs(next);
              }}
            />
          </div>
        ))}
      </div>
    </form>
  );
}
