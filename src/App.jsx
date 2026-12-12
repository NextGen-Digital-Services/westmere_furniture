import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { PublicLayout } from './components/PublicLayout';
import { Preloader } from './components/Preloader';

// Lazy-loaded Public Pages
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ShopPage = lazy(() => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const CollectionsPage = lazy(() =>
  import('./pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage }))
);
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const OrderSuccessPage = lazy(() =>
  import('./pages/OrderSuccessPage').then((m) => ({ default: m.OrderSuccessPage }))
);
const TrackOrderPage = lazy(() =>
  import('./pages/TrackOrderPage').then((m) => ({ default: m.TrackOrderPage }))
);
const WishlistPage = lazy(() =>
  import('./pages/WishlistPage').then((m) => ({ default: m.WishlistPage }))
);
const CustomFurniturePage = lazy(() =>
  import('./pages/CustomFurniturePage').then((m) => ({ default: m.CustomFurniturePage }))
);
const CraftsmanshipPage = lazy(() =>
  import('./pages/CraftsmanshipPage').then((m) => ({ default: m.CraftsmanshipPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const ShippingReturnsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.ShippingReturnsPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.NotFoundPage }))
);

// Code-split Admin Panel
const AdminLayout = lazy(() =>
  import('./admin/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const AdminDashboard = lazy(() =>
  import('./admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const AdminProducts = lazy(() =>
  import('./admin/AdminProducts').then((m) => ({ default: m.AdminProducts }))
);
const AdminCategories = lazy(() =>
  import('./admin/AdminCategories').then((m) => ({ default: m.AdminCategories }))
);
const AdminOrders = lazy(() =>
  import('./admin/AdminOrders').then((m) => ({ default: m.AdminOrders }))
);
const AdminCustomers = lazy(() =>
  import('./admin/AdminCustomers').then((m) => ({ default: m.AdminCustomers }))
);
const AdminInventory = lazy(() =>
  import('./admin/AdminInventory').then((m) => ({ default: m.AdminInventory }))
);
const AdminEnquiries = lazy(() =>
  import('./admin/AdminEnquiries').then((m) => ({ default: m.AdminEnquiries }))
);
const AdminCoupons = lazy(() =>
  import('./admin/AdminCoupons').then((m) => ({ default: m.AdminCoupons }))
);
const AdminReviews = lazy(() =>
  import('./admin/AdminReviews').then((m) => ({ default: m.AdminReviews }))
);
const AdminContent = lazy(() =>
  import('./admin/AdminContent').then((m) => ({ default: m.AdminContent }))
);
const AdminSubscribers = lazy(() =>
  import('./admin/AdminSubscribers').then((m) => ({ default: m.AdminSubscribers }))
);
const AdminReports = lazy(() =>
  import('./admin/AdminReports').then((m) => ({ default: m.AdminReports }))
);
const AdminSettings = lazy(() =>
  import('./admin/AdminSettings').then((m) => ({ default: m.AdminSettings }))
);

function RouteFallback() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--stone)' }}>
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <>
      <Preloader />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/collections/:slug" element={<CollectionsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
            <Route path="/track-order" element={<TrackOrderPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/custom-furniture" element={<CustomFurniturePage />} />
            <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="enquiries" element={<AdminEnquiries />} />
            <Route path="coupons" element={<AdminCoupons />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="subscribers" element={<AdminSubscribers />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
