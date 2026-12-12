import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { dataService } from '../data/dataService';
import { generateId, slugify } from '../utils/format';
import { updateMonogramFavicon } from '../utils/favicon';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => dataService.getProducts());
  const [categories, setCategories] = useState(() => dataService.getCategories());
  const [orders, setOrders] = useState(() => dataService.getOrders());
  const [customers, setCustomers] = useState(() => dataService.getCustomers());
  const [reviews, setReviews] = useState(() => dataService.getReviews());
  const [enquiries, setEnquiries] = useState(() => dataService.getEnquiries());
  const [coupons, setCoupons] = useState(() => dataService.getCoupons());
  const [subscribers, setSubscribers] = useState(() => dataService.getSubscribers());
  const [stockLog, setStockLog] = useState(() => dataService.getStockLog());
  const [settings, setSettings] = useState(() => dataService.getSettings());

  useEffect(() => {
    updateMonogramFavicon(settings.brandName);
  }, [settings.brandName]);

  // Products CRUD
  const addProduct = useCallback((prod) => {
    const newProd = {
      ...prod,
      id: prod.id || generateId('PROD'),
      slug: prod.slug || slugify(prod.name),
      status: prod.status || 'published'
    };
    setProducts((prev) => {
      const next = [newProd, ...prev];
      dataService.saveProducts(next);
      return next;
    });
    return newProd;
  }, []);

  const updateProduct = useCallback((id, patch) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, ...patch } : p));
      dataService.saveProducts(next);
      return next;
    });
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      dataService.saveProducts(next);
      return next;
    });
  }, []);

  const duplicateProduct = useCallback((id) => {
    setProducts((prev) => {
      const src = prev.find((p) => p.id === id);
      if (!src) return prev;
      const copy = {
        ...src,
        id: generateId('PROD'),
        sku: `${src.sku}-COPY`,
        name: `${src.name} (Copy)`,
        slug: `${src.slug}-copy-${Date.now().toString(36).slice(-3)}`,
        status: 'draft'
      };
      const next = [copy, ...prev];
      dataService.saveProducts(next);
      return next;
    });
  }, []);

  // Categories CRUD
  const saveCategory = useCallback((cat) => {
    setCategories((prev) => {
      const exists = prev.some((c) => c.id === cat.id);
      const item = {
        ...cat,
        id: cat.id || generateId('CAT'),
        slug: cat.slug || slugify(cat.name)
      };
      const next = exists
        ? prev.map((c) => (c.id === item.id ? item : c))
        : [...prev, item];
      next.sort((a, b) => (a.order || 0) - (b.order || 0));
      dataService.saveCategories(next);
      return next;
    });
  }, []);

  const deleteCategory = useCallback((id) => {
    setCategories((prev) => {
      const next = prev.filter((c) => c.id !== id);
      dataService.saveCategories(next);
      return next;
    });
  }, []);

  // Orders
  const createOrder = useCallback((orderInput) => {
    const newOrder = {
      ...orderInput,
      id: generateId('ORD'),
      createdAt: new Date().toISOString(),
      status: 'Placed'
    };

    setOrders((prev) => {
      const next = [newOrder, ...prev];
      dataService.saveOrders(next);
      return next;
    });

    // Deduct stock and write stock log
    setProducts((prev) => {
      const logs = [];
      const next = prev.map((p) => {
        const ordered = newOrder.items.find((i) => i.productId === p.id);
        if (!ordered) return p;
        const newStock = Math.max(0, (p.stock || 0) - ordered.qty);
        logs.push({
          id: generateId('LOG'),
          productId: p.id,
          productName: p.name,
          delta: -ordered.qty,
          newStock,
          reason: `Order ${newOrder.id}`,
          createdAt: new Date().toISOString()
        });
        return { ...p, stock: newStock };
      });
      if (logs.length > 0) {
        setStockLog((prevLogs) => {
          const updatedLogs = [...logs, ...prevLogs];
          dataService.saveStockLog(updatedLogs);
          return updatedLogs;
        });
      }
      dataService.saveProducts(next);
      return next;
    });

    // Upsert customer record
    setCustomers((prev) => {
      const existing = prev.find(
        (c) => c.email.toLowerCase() === newOrder.customerEmail.toLowerCase()
      );
      if (existing) return prev;
      const newCust = {
        id: generateId('CUST'),
        name: newOrder.customerName,
        email: newOrder.customerEmail,
        phone: newOrder.customerPhone,
        city: newOrder.city,
        joinedAt: newOrder.createdAt
      };
      const next = [newCust, ...prev];
      dataService.saveCustomers(next);
      return next;
    });

    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === orderId ? { ...o, status } : o));
      dataService.saveOrders(next);
      return next;
    });
  }, []);

  // Inventory adjustment
  const adjustStock = useCallback((productId, delta, reason = 'Manual adjustment') => {
    setProducts((prev) => {
      let logEntry = null;
      const next = prev.map((p) => {
        if (p.id !== productId) return p;
        const newStock = Math.max(0, (Number(p.stock) || 0) + Number(delta));
        logEntry = {
          id: generateId('LOG'),
          productId: p.id,
          productName: p.name,
          delta: Number(delta),
          newStock,
          reason,
          createdAt: new Date().toISOString()
        };
        return { ...p, stock: newStock };
      });
      dataService.saveProducts(next);
      if (logEntry) {
        setStockLog((prevLogs) => {
          const updated = [logEntry, ...prevLogs];
          dataService.saveStockLog(updated);
          return updated;
        });
      }
      return next;
    });
  }, []);

  // Reviews
  const addReview = useCallback((review) => {
    const item = {
      ...review,
      id: generateId('REV'),
      createdAt: new Date().toISOString(),
      status: 'approved'
    };
    setReviews((prev) => {
      const next = [item, ...prev];
      dataService.saveReviews(next);
      return next;
    });
    return item;
  }, []);

  const updateReviewStatus = useCallback((id, status) => {
    setReviews((prev) => {
      const next = prev.map((r) => (r.id === id ? { ...r, status } : r));
      dataService.saveReviews(next);
      return next;
    });
  }, []);

  // Enquiries
  const addEnquiry = useCallback((enquiry) => {
    const item = {
      ...enquiry,
      id: generateId('ENQ'),
      status: 'New',
      notes: '',
      createdAt: new Date().toISOString()
    };
    setEnquiries((prev) => {
      const next = [item, ...prev];
      dataService.saveEnquiries(next);
      return next;
    });
    return item;
  }, []);

  const updateEnquiry = useCallback((id, patch) => {
    setEnquiries((prev) => {
      const next = prev.map((e) => (e.id === id ? { ...e, ...patch } : e));
      dataService.saveEnquiries(next);
      return next;
    });
  }, []);

  // Coupons
  const saveCoupon = useCallback((coupon) => {
    setCoupons((prev) => {
      const exists = prev.some((c) => c.id === coupon.id);
      const item = {
        ...coupon,
        id: coupon.id || generateId('CPN'),
        code: String(coupon.code || '').trim().toUpperCase()
      };
      const next = exists
        ? prev.map((c) => (c.id === item.id ? item : c))
        : [item, ...prev];
      dataService.saveCoupons(next);
      return next;
    });
  }, []);

  const deleteCoupon = useCallback((id) => {
    setCoupons((prev) => {
      const next = prev.filter((c) => c.id !== id);
      dataService.saveCoupons(next);
      return next;
    });
  }, []);

  // Subscribers
  const addSubscriber = useCallback((email) => {
    const clean = String(email || '').trim().toLowerCase();
    if (!clean) return false;
    let added = false;
    setSubscribers((prev) => {
      if (prev.some((s) => s.email.toLowerCase() === clean)) {
        return prev;
      }
      added = true;
      const next = [
        { id: generateId('SUB'), email: clean, subscribedAt: new Date().toISOString() },
        ...prev
      ];
      dataService.saveSubscribers(next);
      return next;
    });
    return added;
  }, []);

  // Settings
  const updateSettings = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      dataService.saveSettings(next);
      return next;
    });
  }, []);

  // Reset Demo Data
  const resetDemoData = useCallback(() => {
    dataService.resetAllDemoData();
    setProducts(dataService.getProducts());
    setCategories(dataService.getCategories());
    setOrders(dataService.getOrders());
    setCustomers(dataService.getCustomers());
    setReviews(dataService.getReviews());
    setEnquiries(dataService.getEnquiries());
    setCoupons(dataService.getCoupons());
    setSubscribers(dataService.getSubscribers());
    setStockLog(dataService.getStockLog());
    setSettings(dataService.getSettings());
  }, []);

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        orders,
        customers,
        reviews,
        enquiries,
        coupons,
        subscribers,
        stockLog,
        settings,
        addProduct,
        updateProduct,
        deleteProduct,
        duplicateProduct,
        saveCategory,
        deleteCategory,
        createOrder,
        updateOrderStatus,
        adjustStock,
        addReview,
        updateReviewStatus,
        addEnquiry,
        updateEnquiry,
        saveCoupon,
        deleteCoupon,
        addSubscriber,
        updateSettings,
        resetDemoData
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
