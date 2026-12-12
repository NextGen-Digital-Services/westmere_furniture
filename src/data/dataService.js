import {
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_CUSTOMERS,
  INITIAL_ENQUIRIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_SETTINGS,
  INITIAL_STOCK_LOG,
  INITIAL_SUBSCRIBERS
} from './seedData';

export const STORAGE_KEYS = {
  PRODUCTS: 'atelier_products_v1',
  CATEGORIES: 'atelier_categories_v1',
  ORDERS: 'atelier_orders_v1',
  CUSTOMERS: 'atelier_customers_v1',
  REVIEWS: 'atelier_reviews_v1',
  ENQUIRIES: 'atelier_enquiries_v1',
  COUPONS: 'atelier_coupons_v1',
  SUBSCRIBERS: 'atelier_subscribers_v1',
  STOCK_LOG: 'atelier_stock_log_v1',
  SETTINGS: 'atelier_settings_v1',
  CART: 'atelier_cart_v1',
  WISHLIST: 'atelier_wishlist_v1',
  RECENTLY_VIEWED: 'atelier_recent_v1',
  USER_AUTH: 'atelier_user_auth_v1',
  USER_ACCOUNTS: 'atelier_user_accounts_v1',
  ADMIN_AUTH: 'atelier_admin_auth_v1'
};

function readStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStore(key, data) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Handle storage quota gracefully
  }
  return data;
}

export const dataService = {
  // Products
  getProducts: () => readStore(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS),
  saveProducts: (items) => writeStore(STORAGE_KEYS.PRODUCTS, items),

  // Categories
  getCategories: () => readStore(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES),
  saveCategories: (items) => writeStore(STORAGE_KEYS.CATEGORIES, items),

  // Orders
  getOrders: () => readStore(STORAGE_KEYS.ORDERS, INITIAL_ORDERS),
  saveOrders: (items) => writeStore(STORAGE_KEYS.ORDERS, items),

  // Customers
  getCustomers: () => readStore(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS),
  saveCustomers: (items) => writeStore(STORAGE_KEYS.CUSTOMERS, items),

  // Reviews
  getReviews: () => readStore(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS),
  saveReviews: (items) => writeStore(STORAGE_KEYS.REVIEWS, items),

  // Enquiries
  getEnquiries: () => readStore(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES),
  saveEnquiries: (items) => writeStore(STORAGE_KEYS.ENQUIRIES, items),

  // Coupons
  getCoupons: () => readStore(STORAGE_KEYS.COUPONS, INITIAL_COUPONS),
  saveCoupons: (items) => writeStore(STORAGE_KEYS.COUPONS, items),

  // Subscribers
  getSubscribers: () => readStore(STORAGE_KEYS.SUBSCRIBERS, INITIAL_SUBSCRIBERS),
  saveSubscribers: (items) => writeStore(STORAGE_KEYS.SUBSCRIBERS, items),

  // Stock Log
  getStockLog: () => readStore(STORAGE_KEYS.STOCK_LOG, INITIAL_STOCK_LOG),
  saveStockLog: (items) => writeStore(STORAGE_KEYS.STOCK_LOG, items),

  // Settings
  getSettings: () => readStore(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS),
  saveSettings: (settings) => writeStore(STORAGE_KEYS.SETTINGS, settings),

  // Reset all demo data
  resetAllDemoData: () => {
    writeStore(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    writeStore(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    writeStore(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    writeStore(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
    writeStore(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
    writeStore(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES);
    writeStore(STORAGE_KEYS.COUPONS, INITIAL_COUPONS);
    writeStore(STORAGE_KEYS.SUBSCRIBERS, INITIAL_SUBSCRIBERS);
    writeStore(STORAGE_KEYS.STOCK_LOG, INITIAL_STOCK_LOG);
    writeStore(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
  }
};
