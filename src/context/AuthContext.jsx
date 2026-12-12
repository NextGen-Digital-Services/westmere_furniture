import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../data/dataService';
import { generateId } from '../utils/format';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useLocalStorage(STORAGE_KEYS.USER_ACCOUNTS, [
    {
      id: 'USR-DEMO',
      name: 'Demo Guest',
      email: 'guest@example.com',
      password: 'password123',
      phone: '+91 90000 00000',
      addresses: [
        {
          id: 'ADDR-1',
          label: 'Home (Demo)',
          line1: '18 Lavelle Road, Demo Block',
          city: 'Bengaluru',
          pincode: '560001'
        }
      ]
    }
  ]);

  const [currentUser, setCurrentUser] = useLocalStorage(STORAGE_KEYS.USER_AUTH, null);
  const [isAdmin, setIsAdmin] = useLocalStorage(STORAGE_KEYS.ADMIN_AUTH, false);

  const loginCustomer = useCallback(
    (email, password) => {
      const match = accounts.find(
        (a) =>
          a.email.toLowerCase() === String(email).trim().toLowerCase() &&
          a.password === password
      );
      if (!match) return { ok: false, message: 'Invalid email or password.' };
      const { password: _, ...safe } = match;
      setCurrentUser(safe);
      return { ok: true, user: safe };
    },
    [accounts, setCurrentUser]
  );

  const registerCustomer = useCallback(
    ({ name, email, password, phone }) => {
      const cleanEmail = String(email).trim().toLowerCase();
      if (accounts.some((a) => a.email.toLowerCase() === cleanEmail)) {
        return { ok: false, message: 'An account with this email already exists.' };
      }
      const created = {
        id: generateId('USR'),
        name: name.trim(),
        email: cleanEmail,
        password,
        phone: phone || '',
        addresses: []
      };
      setAccounts((prev) => [...prev, created]);
      const { password: _, ...safe } = created;
      setCurrentUser(safe);
      return { ok: true, user: safe };
    },
    [accounts, setAccounts, setCurrentUser]
  );

  const updateCustomerProfile = useCallback(
    (patch) => {
      if (!currentUser) return;
      setAccounts((prev) =>
        prev.map((a) => (a.id === currentUser.id ? { ...a, ...patch } : a))
      );
      setCurrentUser((prev) => ({ ...prev, ...patch }));
    },
    [currentUser, setAccounts, setCurrentUser]
  );

  const logoutCustomer = useCallback(() => {
    setCurrentUser(null);
  }, [setCurrentUser]);

  const loginAdmin = useCallback(
    (email, password) => {
      if (
        String(email).trim().toLowerCase() === 'admin@brand.com' &&
        password === 'admin123'
      ) {
        setIsAdmin(true);
        return { ok: true };
      }
      return { ok: false, message: 'Invalid admin credentials. Use demo credentials shown below.' };
    },
    [setIsAdmin]
  );

  const logoutAdmin = useCallback(() => {
    setIsAdmin(false);
  }, [setIsAdmin]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loginCustomer,
        registerCustomer,
        updateCustomerProfile,
        logoutCustomer,
        isAdmin,
        loginAdmin,
        logoutAdmin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
