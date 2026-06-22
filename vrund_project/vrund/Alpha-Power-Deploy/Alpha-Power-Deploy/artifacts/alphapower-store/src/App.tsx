import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ContentProvider } from './context/ContentContext';
import { ProductProvider } from './context/ProductContext';
import { LoadingScreen } from './components/LoadingScreen';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import CartPage from './components/CartPage';
import CheckoutPage from './components/CheckoutPage';
import HeroSlider from './components/HeroSlider';
import TrustBar from './components/TrustBar';
import CategoryNav from './components/CategoryNav';
import ProductGrid from './components/ProductGrid';
import ScienceSection from './components/ScienceSection';
import StatsSection from './components/StatsSection';
import GutHealthSection from './components/GutHealthSection';
import CollectionsSection from './components/CollectionsSection';
import ShopByNeed from './components/ShopByNeed';
import BeforeAfterSection from './components/BeforeAfterSection';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import GameSection from './components/GameSection';
import Footer from './components/Footer';
import ShopPage from './components/ShopPage';
import ProductPage from './components/ProductPage';
import OurStoryPage from './components/OurStoryPage';
import FAQPage from './components/FAQPage';
import ContactPage from './components/ContactPage';
import JournalPage from './components/JournalPage';
import TitanWashSection from './components/TitanWashSection';
import HairSystemSection from './components/HairSystemSection';
import InnerEdgeSection from './components/InnerEdgeSection';
import UserAuthModal from './components/UserAuthModal';
import UserProfilePage from './components/UserProfilePage';
import UserSettingsPage from './components/UserSettingsPage';
import AdminApp from './admin/AdminApp';

type Page = 'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'story' | 'faq' | 'contact' | 'journal' | 'profile' | 'settings';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
};
const pageTransition = { duration: 0.38, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full">
      {children}
    </div>
  );
}

/* ── Admin routing ─────────────────────────────────────────── */
const IS_ADMIN = typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');

export default function App() {
  const [appReady, setAppReady] = useState(false);
  const [page, setPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number>(1);

  const navigate = (p: string, id?: number) => {
    setPage(p as Page);
    if (id !== undefined) setSelectedProductId(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  /* Admin bypasses the regular app entirely */
  if (IS_ADMIN) {
    return (
      <AuthProvider>
        <ProductProvider>
          <ContentProvider>
            <AdminApp />
          </ContentProvider>
        </ProductProvider>
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <ProductProvider>
        <ContentProvider>
          <>
            <LoadingScreen onFinish={() => setAppReady(true)} />

            {appReady && (
              <CartProvider>
                <div className="min-h-screen bg-cream font-sans">
                  <Navbar onNavigate={navigate} />
                  <CartDrawer onNavigate={navigate} />
                  <UserAuthModal />

                  <AnimatePresence mode="wait">
                    {page === 'home' && (
                      <PageWrapper key="home">
                        <main className="pt-0">
                          <HeroSlider onNavigate={navigate} />
                          <TrustBar />
                          <CategoryNav onNavigate={navigate} />
                          <ProductGrid onNavigate={navigate} />
                          <HairSystemSection onNavigate={navigate} />
                          <ScienceSection onNavigate={navigate} />
                          <TitanWashSection onNavigate={navigate} />
                          <StatsSection />
                          <InnerEdgeSection onNavigate={navigate} />
                          <GutHealthSection />
                          <CollectionsSection onNavigate={navigate} />
                          <ShopByNeed />
                          <BeforeAfterSection onNavigate={navigate} />
                          <Testimonials onNavigate={navigate} />
                          <Newsletter />
                          <GameSection onNavigate={navigate} />
                          <Footer onNavigate={navigate} />
                        </main>
                      </PageWrapper>
                    )}

                    {page === 'shop' && (
                      <PageWrapper key="shop">
                        <ShopPage onNavigate={navigate} />
                        <Footer onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'product' && (
                      <PageWrapper key={`product-${selectedProductId}`}>
                        <ProductPage productId={selectedProductId} onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'cart' && (
                      <PageWrapper key="cart">
                        <CartPage onNavigate={navigate} />
                        <Footer onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'checkout' && (
                      <PageWrapper key="checkout">
                        <CheckoutPage onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'story' && (
                      <PageWrapper key="story">
                        <OurStoryPage onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'faq' && (
                      <PageWrapper key="faq">
                        <FAQPage onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'contact' && (
                      <PageWrapper key="contact">
                        <ContactPage onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'journal' && (
                      <PageWrapper key="journal">
                        <JournalPage onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'profile' && (
                      <PageWrapper key="profile">
                        <UserProfilePage onNavigate={navigate} />
                        <Footer onNavigate={navigate} />
                      </PageWrapper>
                    )}

                    {page === 'settings' && (
                      <PageWrapper key="settings">
                        <UserSettingsPage onNavigate={navigate} />
                        <Footer onNavigate={navigate} />
                      </PageWrapper>
                    )}
                  </AnimatePresence>
                </div>
              </CartProvider>
            )}
          </>
        </ContentProvider>
      </ProductProvider>
    </AuthProvider>
  );
}
