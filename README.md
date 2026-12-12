# Atelier Furniture E-Commerce & Admin Panel

An Italian-atelier inspired furniture storefront and full client-side admin panel built with React, Vite, React Router, Framer Motion, and Lucide icons. All data is persisted locally in `localStorage` so every feature (catalog CRUD, image uploads, cart, coupons, checkout, order tracking, enquiries, content editing, and brand settings) works without a backend.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Demo Credentials

- **Admin Panel (`/admin`)**: `admin@brand.com` / `admin123`
- **Customer Account (`/account`)**: `guest@example.com` / `password123` (or register a new account)
- **Demo Coupon Codes**: `ATELIER10` (10% off above 50,000), `WELCOME5000` (5,000 flat off above 60,000)

## Folder Structure

```text
public/
  images/
    products/         # 10 furniture product images
    manufacturing/    # 4 workshop craftsmanship images
src/
  admin/              # Code-split admin modules & espresso sidebar layout
  components/         # Reusable UI, header, footer, cart drawer, product cards
    home/             # Home page editorial sections
  context/            # StoreContext, CartContext, AuthContext, ToastContext
  data/               # seedData.js & dataService.js abstraction layer
  hooks/              # useScrollReveal, useCounter, useLocalStorage, useMediaQuery, useDebounce
  pages/              # Storefront routes
  styles/             # Design tokens, global styles, component & layout CSS
  utils/              # Currency/date formatters, canvas image compression, CSV export, favicon
vercel.json           # SPA rewrite for client-side routes
```

## Connecting a Real Backend Later

All persistence is isolated in `src/data/dataService.js` and `src/context/StoreContext.jsx`. Replace these `dataService` methods with API calls (`fetch` / REST / GraphQL / Supabase):

1. `getProducts()` / `saveProducts()` -> `GET /api/products`, `POST/PATCH/DELETE /api/products/:id`
2. `getCategories()` / `saveCategories()` -> `GET/POST/PATCH/DELETE /api/categories`
3. `getOrders()` / `saveOrders()` -> `GET /api/orders`, `POST /api/orders`, `PATCH /api/orders/:id/status`
4. `getCustomers()` / `saveCustomers()` -> `GET /api/customers`
5. `getReviews()` / `saveReviews()` -> `GET/POST/PATCH /api/reviews`
6. `getEnquiries()` / `saveEnquiries()` -> `GET/POST/PATCH /api/enquiries`
7. `getCoupons()` / `saveCoupons()` -> `GET/POST/DELETE /api/coupons`
8. `getSubscribers()` / `saveSubscribers()` -> `GET/POST /api/subscribers`
9. `getStockLog()` / `saveStockLog()` -> `GET/POST /api/inventory/logs`
10. `getSettings()` / `saveSettings()` -> `GET/PUT /api/settings`
11. Replace `utils/imageCompress.js` base64 data URLs with multipart upload to S3 / Cloudinary / object storage.
