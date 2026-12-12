import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useStore } from '../context/StoreContext';
import { HeroSection } from '../components/home/HeroSection';
import { HomeCatalogSections } from '../components/home/HomeCatalogSections';
import { HomeCraftAndTrust } from '../components/home/HomeCraftAndTrust';
import { QuickViewModal } from '../components/QuickViewModal';

export function HomePage() {
  const { settings } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
      <Helmet>
        <title>{settings.seoTitle || settings.brandName}</title>
        <meta name="description" content={settings.seoDescription} />
      </Helmet>

      <HeroSection />
      <HomeCatalogSections onQuickView={setQuickViewProduct} />
      <HomeCraftAndTrust />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
