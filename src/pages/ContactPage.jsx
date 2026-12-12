import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';

export function ContactPage() {
  const { settings, addEnquiry } = useStore();
  const { notify } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      notify('Please complete name, email, and message.', 'error');
      return;
    }
    addEnquiry({ type: 'Contact', ...form });
    setForm({ name: '', email: '', phone: '', message: '' });
    notify('Message received. Recorded in Admin Enquiries.');
  };

  return (
    <>
      <Helmet>
        <title>Contact — {settings.brandName}</title>
      </Helmet>

      <section className="section section--linen" style={{ paddingBlock: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">Showroom & Studio</span>
          <h1 className="display-title" style={{ marginTop: '0.35rem' }}>
            Get in <em>Touch</em>
          </h1>
        </div>
      </section>

      <section className="section section--ivory">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '2.25rem',
            alignItems: 'start'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="surface-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.55rem' }}>Visit or Write</h2>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin size={18} color="var(--terracotta)" />
                <span>{settings.address}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} color="var(--terracotta)" />
                <span>{settings.phone}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={18} color="var(--terracotta)" />
                <span>{settings.email}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Clock size={18} color="var(--terracotta)" />
                <span>{settings.hours}</span>
              </div>
              <a
                href={`https://wa.me/${String(settings.whatsapp || '').replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn--walnut btn--sm"
                style={{ alignSelf: 'flex-start' }}
              >
                <MessageCircle size={16} /> Message on WhatsApp
              </a>
            </div>

            {/* Map Embed Placeholder Block */}
            <div
              className="surface-card"
              style={{
                padding: '2rem',
                backgroundColor: 'var(--linen)',
                minHeight: '200px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.5rem'
              }}
            >
              <MapPin size={26} color="var(--brass)" />
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                Showroom Map Location
              </strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--stone)' }}>
                {settings.address} (Configure exact map coordinates when connecting live embed)
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="surface-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.55rem' }}>Send an Enquiry</h2>
            <div className="field">
              <label className="field__label">Name</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="field">
              <label className="field__label">Email</label>
              <input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="field">
              <label className="field__label">Phone</label>
              <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="field">
              <label className="field__label">Message</label>
              <textarea className="textarea" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn--primary">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}
