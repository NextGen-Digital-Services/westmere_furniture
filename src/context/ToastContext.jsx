import { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, AlertCircle, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 3400);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div
        aria-live="polite"
        style={{
          position: 'fixed',
          bottom: '5rem',
          right: '1.25rem',
          zIndex: 9000,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
          maxWidth: '340px',
          pointerEvents: 'none'
        }}
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.22 }}
              style={{
                pointerEvents: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '0.75rem 1rem',
                backgroundColor: t.type === 'error' ? '#9B3B2B' : '#231913',
                color: '#F5EFE6',
                border: '1px solid #B08D57',
                borderRadius: '2px',
                fontSize: '0.88rem'
              }}
            >
              {t.type === 'error' ? (
                <AlertCircle size={16} color="#F5EFE6" />
              ) : (
                <Check size={16} color="#B08D57" />
              )}
              <span style={{ flex: 1 }}>{t.message}</span>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => removeToast(t.id)}
                style={{
                  background: 'transparent',
                  border: 0,
                  color: '#F5EFE6',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  padding: '2px'
                }}
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
