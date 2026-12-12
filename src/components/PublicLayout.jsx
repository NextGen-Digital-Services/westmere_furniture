import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { MobileBottomBar } from './MobileBottomBar';
import { FloatingActions } from './FloatingActions';
import { useStore } from '../context/StoreContext';

export function PublicLayout() {
  const { pathname } = useLocation();
  const { settings } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Helmet>
        <title>{settings.seoTitle || settings.brandName}</title>
        <meta name="description" content={settings.seoDescription} />
      </Helmet>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="public-main">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <CartDrawer />
      <MobileBottomBar />
      <FloatingActions />
    </>
  );
}
