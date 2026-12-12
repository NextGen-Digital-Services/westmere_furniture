import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  Boxes,
  MessageSquare,
  Tag,
  Star,
  FileEdit,
  Mail,
  BarChart3,
  Settings,
  Sun,
  Moon,
  Bell,
  Menu,
  X,
  LogOut,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { AdminLogin } from './AdminLogin';
import './admin.css';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { to: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { to: '/admin/coupons', label: 'Coupons', icon: Tag },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/content', label: 'Homepage / Content', icon: FileEdit },
  { to: '/admin/subscribers', label: 'Subscribers', icon: Mail },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings }
];

export function AdminLayout() {
  const { isAdmin, logoutAdmin } = useAuth();
  const { settings, orders, enquiries, products } = useStore();
  const navigate = useNavigate();

  const [theme, setTheme] = useState('light');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');

  if (!isAdmin) {
    return <AdminLogin />;
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'New').length;
  const lowStockCount = products.filter(
    (p) => (p.stock || 0) <= (settings.lowStockThreshold || 4)
  ).length;
  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'Placed' || o.status === 'Confirmed'
  ).length;
  const totalNotifications = newEnquiriesCount + lowStockCount + pendingOrdersCount;

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    navigate(`/admin/products?q=${encodeURIComponent(quickQuery.trim())}`);
  };

  return (
    <div className="adm-shell" data-admin-theme={theme}>
      {/* Desktop Sidebar */}
      <aside className={`adm-sidebar ${collapsed ? 'adm-sidebar--collapsed' : ''}`}>
        <div className="adm-sidebar__brand">
          {!collapsed && (
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {settings.brandName}
            </span>
          )}
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => setCollapsed((c) => !c)}
            style={{ background: 'transparent', border: 0, color: '#F5EFE6', cursor: 'pointer', minWidth: 32, minHeight: 32 }}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        <nav className="adm-nav" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={item.label}
                className={({ isActive }) =>
                  `adm-nav__link ${isActive ? 'adm-nav__link--active' : ''}`
                }
              >
                <Icon size={17} style={{ flexShrink: 0 }} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(176,141,87,0.25)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <Link to="/" className="adm-nav__link" title="View Storefront">
            <ExternalLink size={17} />
            {!collapsed && <span>View Storefront</span>}
          </Link>
          <button
            type="button"
            className="adm-nav__link"
            onClick={logoutAdmin}
            style={{ background: 'transparent', border: 0, cursor: 'pointer', textAlign: 'left' }}
          >
            <LogOut size={17} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="adm-main">
        <header className="adm-topbar no-print">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flex: '1 1 240px' }}>
            <button
              type="button"
              className="btn--icon adm-mobile-nav-btn"
              aria-label="Open admin menu"
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu size={19} />
            </button>

            <form onSubmit={handleGlobalSearch} style={{ flex: 1, maxWidth: '360px' }}>
              <input
                type="search"
                className="input"
                placeholder="Search products in admin..."
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                aria-label="Search admin products"
              />
            </form>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }}>
            <button
              type="button"
              className="btn--icon"
              aria-label="Toggle admin light/dark theme"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <button
              type="button"
              className="btn--icon"
              aria-label="Admin notifications"
              onClick={() => setNotifOpen((o) => !o)}
              style={{ position: 'relative' }}
            >
              <Bell size={17} />
              {totalNotifications > 0 && (
                <span className="header-badge">{totalNotifications}</span>
              )}
            </button>

            {notifOpen && (
              <div
                className="adm-card"
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '115%',
                  width: '280px',
                  zIndex: 600,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  fontSize: '0.84rem'
                }}
              >
                <strong>Studio Alerts</strong>
                <Link to="/admin/orders" onClick={() => setNotifOpen(false)}>
                  • {pendingOrdersCount} order(s) awaiting production/dispatch
                </Link>
                <Link to="/admin/inventory" onClick={() => setNotifOpen(false)}>
                  • {lowStockCount} low-stock alert(s)
                </Link>
                <Link to="/admin/enquiries" onClick={() => setNotifOpen(false)}>
                  • {newEnquiriesCount} new enquiry / quote request(s)
                </Link>
              </div>
            )}

            <Link to="/" className="btn btn--outline btn--sm">
              Storefront
            </Link>
          </div>
        </header>

        <main className="adm-content">
          <Outlet />
        </main>
      </div>

      {/* Mobile Admin Drawer */}
      {mobileNavOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setMobileNavOpen(false)} />
          <aside
            style={{
              position: 'fixed',
              inset: '0 auto 0 0',
              width: 'min(280px, 85vw)',
              backgroundColor: 'var(--adm-sidebar)',
              color: '#F5EFE6',
              zIndex: 1350,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div className="adm-sidebar__brand">
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                {settings.brandName}
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileNavOpen(false)}
                style={{ background: 'transparent', border: 0, color: '#F5EFE6', cursor: 'pointer', minWidth: 40, minHeight: 40 }}
              >
                <X size={19} />
              </button>
            </div>
            <nav className="adm-nav">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileNavOpen(false)}
                    className={({ isActive }) =>
                      `adm-nav__link ${isActive ? 'adm-nav__link--active' : ''}`
                    }
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <button
                type="button"
                className="adm-nav__link"
                onClick={() => {
                  setMobileNavOpen(false);
                  logoutAdmin();
                }}
                style={{ background: 'transparent', border: 0, cursor: 'pointer', textAlign: 'left', marginTop: '0.5rem' }}
              >
                <LogOut size={17} />
                <span>Sign Out</span>
              </button>
            </nav>
          </aside>
        </>
      )}
    </div>
  );
}
