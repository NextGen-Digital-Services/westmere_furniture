import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';

export function AdminLogin() {
  const { loginAdmin } = useAuth();
  const { settings } = useStore();
  const { notify } = useToast();
  const [email, setEmail] = useState('admin@brand.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = loginAdmin(email, password);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    notify('Signed in to Admin Panel.');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#231913',
        color: '#F5EFE6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
    >
      <Helmet>
        <title>Admin Login — {settings.brandName}</title>
      </Helmet>

      <div
        style={{
          width: 'min(440px, 100%)',
          backgroundColor: '#F5EFE6',
          color: '#3A2A21',
          border: '1px solid #B08D57',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.15rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Lock size={18} color="#B4572F" />
          <span className="eyebrow">Atelier Administration</span>
        </div>

        <h1 className="display-title" style={{ fontSize: '2.1rem' }}>
          {settings.brandName}
        </h1>

        <div
          style={{
            padding: '0.75rem',
            backgroundColor: '#EBE2D3',
            border: '1px solid rgba(176,141,87,0.45)',
            fontSize: '0.84rem'
          }}
        >
          <strong>Demo Credentials:</strong>
          <div>Email: <code>admin@brand.com</code></div>
          <div>Password: <code>admin123</code></div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div className="field">
            <label className="field__label">Admin Email</label>
            <input
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label className="field__label">Password</label>
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <span className="field__error">{error}</span>}
          <button type="submit" className="btn btn--primary">
            Sign In to Admin
          </button>
        </form>

        <Link to="/" style={{ fontSize: '0.84rem', color: '#8A7F72', textAlign: 'center' }}>
          ← Return to Storefront
        </Link>
      </div>
    </div>
  );
}
