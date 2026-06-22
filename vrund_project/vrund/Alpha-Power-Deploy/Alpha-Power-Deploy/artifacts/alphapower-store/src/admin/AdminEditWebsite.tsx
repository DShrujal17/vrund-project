import { useState } from 'react';
import {
  Home, BookOpen, HelpCircle, Mail, FileText, Layers, ShoppingBag,
  Save, Monitor, Eye, Package,
  ExternalLink,
} from 'lucide-react';
import { EditModeContext } from '../context/EditModeContext';
import { useContent } from '../context/ContentContext';
import { CartProvider } from '../context/CartContext';
import HeroSlider from '../components/HeroSlider';
import TrustBar from '../components/TrustBar';
import CategoryNav from '../components/CategoryNav';
import ProductGrid from '../components/ProductGrid';
import HairSystemSection from '../components/HairSystemSection';
import ScienceSection from '../components/ScienceSection';
import TitanWashSection from '../components/TitanWashSection';
import StatsSection from '../components/StatsSection';
import InnerEdgeSection from '../components/InnerEdgeSection';
import GutHealthSection from '../components/GutHealthSection';
import CollectionsSection from '../components/CollectionsSection';
import ShopByNeed from '../components/ShopByNeed';
import BeforeAfterSection from '../components/BeforeAfterSection';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import GameSection from '../components/GameSection';
import Footer from '../components/Footer';
import ShopPage from '../components/ShopPage';
import ProductPage from '../components/ProductPage';
import OurStoryPage from '../components/OurStoryPage';
import FAQPage from '../components/FAQPage';
import ContactPage from '../components/ContactPage';
import JournalPage from '../components/JournalPage';

type PageId =
  | 'home' | 'shop' | 'product' | 'story' | 'faq'
  | 'contact' | 'journal' | 'footer';

interface PageDef {
  id: PageId;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  group: string;
  liveHash?: string; // hash to append to localhost URL for "open live"
}

const PAGES: PageDef[] = [
  // Main
  { id: 'home',     label: 'Home',      Icon: Home,         group: 'Main',    liveHash: '' },
  { id: 'shop',     label: 'Shop',      Icon: ShoppingBag,  group: 'Main',    liveHash: '#shop' },
  { id: 'story',    label: 'Our Story', Icon: BookOpen,     group: 'Main',    liveHash: '#story' },
  { id: 'faq',      label: 'FAQ',       Icon: HelpCircle,   group: 'Main',    liveHash: '#faq' },
  { id: 'contact',  label: 'Contact',   Icon: Mail,         group: 'Main',    liveHash: '#contact' },
  { id: 'journal',  label: 'Journal',   Icon: FileText,     group: 'Main',    liveHash: '#journal' },
];

const GROUPS = ['Main'];

function noop() {}

export default function AdminEditWebsite() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [saved, setSaved] = useState(false);
  const { saveContent } = useContent();

  const handleSave = () => {
    saveContent();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const currentPage = PAGES.find((p) => p.id === activePage);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-start gap-3 flex-shrink-0">
        <Monitor className="w-4 h-4 text-gray-400 flex-none mt-1.5" />

        {/* Page groups */}
        <div className="flex-1 flex flex-wrap gap-x-6 gap-y-1 min-w-0 font-sans">
          {GROUPS.map((group) => (
            <div key={group} className="flex items-center gap-1 flex-wrap">
              <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mr-0.5 whitespace-nowrap">
                {group}
              </span>
              {PAGES.filter((p) => p.group === group).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePage(p.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                    activePage === p.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <p.Icon className="w-3.5 h-3.5 flex-none" />
                  {p.label}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-none font-sans">
          {currentPage?.liveHash !== undefined && (
            <a
              href={`http://localhost:3000/${currentPage.liveHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Live
            </a>
          )}
          <button
            onClick={handleSave}
            className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
              saved
                ? 'bg-green-500 text-white'
                : 'bg-gray-900 text-white hover:bg-gray-700'
            }`}
          >
            <Save className="w-3.5 h-3.5" />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Edit mode banner */}
      <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex items-center gap-2 flex-shrink-0 flex-wrap font-sans">
        <Eye className="w-3.5 h-3.5 text-blue-500 flex-none" />
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse flex-none" />
        <p className="text-xs text-blue-700 font-medium">
          Live Edit Mode — hover any <span className="font-bold">text</span> or{' '}
          <span className="font-bold">image</span> and click to edit instantly.
          <span className="ml-1 text-blue-500">
            Currently editing: <span className="font-bold">{currentPage?.label}</span> page.
          </span>
        </p>
      </div>

      {/* Live page preview */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden bg-white">
        <EditModeContext.Provider value={{ isEditMode: true }}>
          <CartProvider>
            {activePage === 'home' && (
              <div>
                <HeroSlider onNavigate={(page) => setActivePage(page as PageId)} />
                <TrustBar />
                <CategoryNav onNavigate={noop} />
                <ProductGrid onNavigate={noop} />
                <HairSystemSection onNavigate={noop} />
                <ScienceSection onNavigate={noop} />
                <TitanWashSection onNavigate={noop} />
                <StatsSection />
                <InnerEdgeSection onNavigate={noop} />
                <GutHealthSection />
                <CollectionsSection onNavigate={noop} />
                <ShopByNeed />
                <BeforeAfterSection onNavigate={noop} />
                <Testimonials onNavigate={noop} />
                <Newsletter />
                <GameSection onNavigate={noop} />
                <Footer onNavigate={noop} />
              </div>
            )}

            {activePage === 'shop' && (
              <div className="pt-[106px]">
                <ShopPage onNavigate={noop} />
                <Footer onNavigate={noop} />
              </div>
            )}

            {activePage === 'product' && (
              <div className="pt-[72px]">
                <ProductPage productId={1} onNavigate={noop} />
              </div>
            )}

            {activePage === 'story' && <OurStoryPage onNavigate={noop} />}
            {activePage === 'faq' && <FAQPage onNavigate={noop} />}
            {activePage === 'contact' && <ContactPage onNavigate={noop} />}

            {activePage === 'journal' && <JournalPage onNavigate={noop} />}

            {activePage === 'footer' && (
              <div className="py-10">
                <Footer onNavigate={noop} />
              </div>
            )}
          </CartProvider>
        </EditModeContext.Provider>
      </div>
    </div>
  );
}
