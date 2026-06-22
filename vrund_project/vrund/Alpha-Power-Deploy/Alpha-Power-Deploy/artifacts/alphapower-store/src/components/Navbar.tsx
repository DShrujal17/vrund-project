import { useState, useRef, useEffect } from 'react';
import { Home, User, ShoppingCart, ChevronDown, X, Menu, ArrowRight, ChevronRight, LogOut, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

type DropdownKey = 'shop' | 'collections' | 'pages' | 'features' | 'user' | null;

const pagesImages = [
  { label: 'Our Story', image: 'https://images.pexels.com/photos/3683051/pexels-photo-3683051.jpeg?auto=compress&cs=tinysrgb&w=400', page: 'story' },
  { label: 'Our Journal', image: 'https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=400', page: 'journal' },
  { label: 'Contact Us', image: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg?auto=compress&cs=tinysrgb&w=400', page: 'contact' },
];

const pagesLinks = [
  { label: 'Our Story', page: 'story' },
  { label: 'FAQs', page: 'faq' },
  { label: 'Contact Us', page: 'contact' },
  { label: 'Our Journal', page: 'journal' },
  { label: 'Help Center', page: 'faq' },
];

interface NavItemProps {
  label: string;
  dropKey: DropdownKey;
  active: DropdownKey;
  onEnter: (k: DropdownKey) => void;
  onLeave: () => void;
  scrolled: boolean;
}

function NavItem({ label, dropKey, active, onEnter, onLeave, scrolled }: NavItemProps) {
  const isActive = active === dropKey;
  return (
    <button
      className={`flex items-center gap-1 px-3.5 transition-all duration-300 rounded-full font-medium ${
        scrolled ? 'py-0.5 text-xs' : 'py-1.5 text-sm'
      } ${
        isActive 
          ? 'bg-lime text-zinc-950 font-semibold' 
          : 'text-white/90 hover:text-white hover:bg-white/10'
      }`}
      onMouseEnter={() => onEnter(dropKey)}
      onMouseLeave={onLeave}
    >
      {label}
      <motion.span animate={{ rotate: isActive ? 180 : 0 }} transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }} className="flex">
        <ChevronDown className="w-3.5 h-3.5" />
      </motion.span>
    </button>
  );
}

export default function Navbar({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [open, setOpen] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { totalItems, openCart } = useCart();
  const { user, logout, openAuth } = useAuth();

  const nav = (page: string) => { setMobileOpen(false); setOpen(null); onNavigate?.(page); };

  const handleEnter = (key: DropdownKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(key);
  };
  const handleLeave = () => { closeTimer.current = setTimeout(() => setOpen(null), 120); };
  const handleDropdownEnter = () => { if (closeTimer.current) clearTimeout(closeTimer.current); };
  const handleDropdownLeave = () => { closeTimer.current = setTimeout(() => setOpen(null), 120); };

  useEffect(() => {
    const onScroll = () => {
      const hasHero = !!document.querySelector('img[alt="AlphaPower Hero"]');
      const threshold = hasHero ? window.innerHeight - 120 : 40;
      setScrolled(window.scrollY > threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); if (closeTimer.current) clearTimeout(closeTimer.current); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const mobileNav = [
    { label: 'Home', page: 'home' },
    { label: 'Shop', sub: [{ label: 'All Products', page: 'shop' }, { label: 'Best Sellers', page: 'shop' }, { label: 'New Arrivals', page: 'shop' }] },
    { label: 'Collections', sub: [{ label: 'Hair & Beard', page: 'shop' }, { label: 'Grooming', page: 'shop' }, { label: 'Supplements', page: 'shop' }] },
    { label: 'Journal', page: 'journal' },
    { label: 'Our Story', page: 'story' },
    { label: 'FAQs', page: 'faq' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${scrolled ? 'max-h-0 opacity-0 pointer-events-none' : 'max-h-10 opacity-100'}`}>
          <div className="bg-forest-950/95 backdrop-blur-sm text-white/70 text-xs text-center py-2 px-4 tracking-wide">
            Free shipping on orders over $65 — Use code <span className="text-lime font-semibold">ALPHAPOWER</span>
          </div>
        </div>        <div className={`transition-all duration-500 ease-in-out ${
          scrolled 
            ? 'px-6 md:px-16 lg:px-[22%] xl:px-[26%] pt-3 pb-2' 
            : 'px-4 pt-2 pb-1'
        }`}>
          <div className={`mx-auto transition-all duration-500 ${
            scrolled 
              ? (open && open !== 'user' ? 'max-w-[1000px]' : 'max-w-[760px]')
              : 'max-w-[1400px]'
          }`}>
            <div className={`relative border transition-all duration-500 bg-forest-900/80 border-white/10 backdrop-blur-xl ${
              scrolled
                ? (open && open !== 'user' 
                    ? 'rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.3)]'
                    : 'rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.15)]')
                : 'rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.3)]'
            }`}>
              <div className={`flex items-center justify-between px-5 transition-all duration-500 ${scrolled ? 'h-[40px]' : 'h-[56px]'}`}>
                <nav className="hidden lg:flex items-center gap-1">
                  <NavItem label="Shop" dropKey="shop" active={open} onEnter={handleEnter} onLeave={handleLeave} scrolled={scrolled} />
                  <NavItem label="Collections" dropKey="collections" active={open} onEnter={handleEnter} onLeave={handleLeave} scrolled={scrolled} />
                  <NavItem label="Pages" dropKey="pages" active={open} onEnter={handleEnter} onLeave={handleLeave} scrolled={scrolled} />
                </nav>

                <motion.button 
                  className="lg:hidden rounded-full transition-colors p-2 text-white hover:bg-white/10" 
                  onClick={() => setMobileOpen(true)} 
                  whileTap={{ scale: 0.9 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.button>

                {/* Logo + Brand name */}
                <button onClick={() => nav('home')} className="absolute left-1/2 -translate-x-1/2 active:scale-95 transition-transform flex items-center gap-2.5">
                  <img src="/AlphaPower.png" alt="AlphaPower" className={`w-auto object-contain transition-all duration-500 ${scrolled ? 'h-5' : 'h-8'}`} />
                  <span className={`font-bold tracking-widest text-white transition-all duration-500 ${scrolled ? 'text-[10px]' : 'text-xs'} hidden sm:block`}>ALPHAPOWER</span>
                </button>

                <div className="flex items-center gap-1">
                  {/* User button */}
                  <div className="relative"
                    onMouseEnter={() => handleEnter('user')}
                    onMouseLeave={handleLeave}
                  >
                    <button
                      className="transition-colors active:scale-90 relative rounded-full p-2 text-white/80 hover:text-white hover:bg-white/10"
                      onClick={() => {
                        if (user) {
                          nav('profile');
                        } else {
                          openAuth('login');
                        }
                      }}
                    >
                      {user ? (
                        <span className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                          {user.avatar}
                        </span>
                      ) : (
                        <User className="w-5 h-5" />
                      )}
                    </button>

                    {/* User dropdown (logged in) */}
                    <AnimatePresence>
                      {open === 'user' && user && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.95 }}
                          transition={{ duration: 0.18 }}
                          className="absolute right-0 top-full mt-2 w-52 backdrop-blur-2xl border rounded-2xl shadow-2xl overflow-hidden z-50 bg-forest-950/95 border-white/10"
                          onMouseEnter={handleDropdownEnter}
                          onMouseLeave={handleDropdownLeave}
                        >
                          <div className="px-4 py-3 border-b border-white/10">
                            <p className="text-sm font-medium truncate text-white">{user.name}</p>
                            <p className="text-xs truncate text-white/40">{user.email}</p>
                          </div>
                          <div className="py-1">
                            {[
                              { icon: User, label: 'My Profile', page: 'profile' },
                              { icon: Settings, label: 'Settings', page: 'settings' },
                            ].map(({ icon: Icon, label, page }) => (
                              <button 
                                key={label} 
                                onClick={() => nav(page)} 
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-white/80 hover:bg-white/10 hover:text-white"
                              >
                                <Icon className="w-4 h-4" />
                                {label}
                              </button>
                            ))}
                          </div>
                          <div className="border-t py-1 border-white/10">
                            <button onClick={() => { logout(); nav('home'); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-500/10 transition-colors">
                              <LogOut className="w-4 h-4" />
                              Sign Out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Home button between Profile and Cart */}
                  <button
                    onClick={() => nav('home')}
                    className="transition-colors active:scale-90 relative rounded-full p-2 text-white/80 hover:text-white hover:bg-white/10"
                    title="Home"
                  >
                    <Home className="w-5 h-5" />
                  </button>

                  <motion.button 
                    className="relative rounded-full transition-colors p-2 text-white/80 hover:text-white hover:bg-white/10"
                    onClick={openCart} 
                    whileTap={{ scale: 0.88 }}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <AnimatePresence>
                      {totalItems > 0 && (
                        <motion.span
                          key="badge"
                          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                          className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center"
                          style={{ backgroundColor: '#2563EB', color: '#ffffff' }}
                        >
                          {totalItems > 9 ? '9+' : totalItems}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              </div>

              <AnimatePresence>
                {open && open !== 'user' && (
                  <motion.div
                    key={open}
                    initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-white/10"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <div className="px-5 py-6">
                      {open === 'pages' && <PagesDropdown onNavigate={nav} scrolled={scrolled} />}
                      {open === 'shop' && <ShopDropdown onNavigate={nav} scrolled={scrolled} />}
                      {open === 'collections' && <CollectionsDropdown onNavigate={nav} scrolled={scrolled} />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div key="mobile-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="fixed inset-0 z-[59] bg-black/40" onClick={() => setMobileOpen(false)} />
            <motion.div
              key="mobile-menu"
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 38 }}
              className="fixed inset-y-0 left-0 z-[60] w-[85vw] max-w-[340px] bg-forest-900 flex flex-col overflow-y-auto scrollbar-hide shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/10 flex-none">
                <div className="flex items-center gap-2">
                  <img src="/AlphaPower.png" alt="AlphaPower" className="h-7 w-auto object-contain" />
                  <span className="font-bold tracking-widest text-white text-[10px]">ALPHAPOWER</span>
                </div>
                <motion.button onClick={() => { setMobileOpen(false); setMobileSection(null); }} whileTap={{ scale: 0.88 }} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <X className="w-5 h-5 text-white" />
                </motion.button>
              </div>

              {/* User info in mobile menu */}
              {user ? (
                <button
                  onClick={() => nav('profile')}
                  className="w-full text-left px-6 py-4 border-b border-white/10 flex items-center gap-3 hover:bg-white/5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-none">{user.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{user.name}</p>
                    <p className="text-xs text-white/40 truncate">{user.email}</p>
                  </div>
                </button>
              ) : (
                <div className="px-6 py-4 border-b border-white/10">
                  <button onClick={() => { setMobileOpen(false); openAuth('login'); }} className="w-full text-center text-sm font-medium text-white/80 bg-white/8 border border-white/15 py-2.5 rounded-xl hover:bg-white/15 transition-colors">
                    Sign In / Register
                  </button>
                </div>
              )}

              <nav className="flex flex-col p-6 gap-1 flex-1">
                {mobileNav.map((item, i) => (
                  <motion.div key={item.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 + 0.1, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                    {'page' in item ? (
                      <button className="w-full text-left text-lg font-medium text-white/90 py-3.5 border-b border-white/10 hover:text-white hover:pl-2 transition-all flex items-center justify-between" onClick={() => nav(item.page!)}>
                        {item.label}
                        <ChevronRight className="w-4 h-4 text-white/30" />
                      </button>
                    ) : (
                      <>
                        <button className="w-full text-left text-lg font-medium text-white/90 py-3.5 border-b border-white/10 hover:text-white transition-colors flex items-center justify-between" onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)}>
                          {item.label}
                          <motion.span animate={{ rotate: mobileSection === item.label ? 180 : 0 }} transition={{ duration: 0.22 }} className="flex">
                            <ChevronDown className="w-4 h-4 text-white/30" />
                          </motion.span>
                        </button>
                        <AnimatePresence>
                          {mobileSection === item.label && item.sub && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                              <div className="pl-4 py-2">
                                {item.sub.map(s => (
                                  <button key={s.label} className="w-full text-left text-sm text-white/60 py-2.5 hover:text-white hover:pl-2 transition-all" onClick={() => nav(s.page)}>{s.label}</button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </motion.div>
                ))}

                {/* Profile & settings if logged in */}
                {user && (
                  <>
                    <motion.button initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.35 }} className="w-full text-left text-lg font-medium text-white/90 py-3.5 border-b border-white/10 flex items-center justify-between hover:text-white hover:pl-2 transition-all" onClick={() => nav('profile')}>
                      My Profile <ChevronRight className="w-4 h-4 text-white/30" />
                    </motion.button>
                    <motion.button initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 0.35 }} className="w-full text-left text-lg font-medium text-white/90 py-3.5 border-b border-white/10 flex items-center justify-between hover:text-white hover:pl-2 transition-all" onClick={() => nav('settings')}>
                      Settings <ChevronRight className="w-4 h-4 text-white/30" />
                    </motion.button>
                  </>
                )}

                <motion.button initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: mobileNav.length * 0.05 + 0.1, duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="flex items-center gap-3 text-lg font-medium text-white/90 py-3.5 border-b border-white/10 hover:text-white transition-colors mt-1" onClick={() => { setMobileOpen(false); openCart(); }}>
                  <ShoppingCart className="w-5 h-5" />
                  Cart {totalItems > 0 && <span className="text-sm font-normal text-white/50">({totalItems})</span>}
                </motion.button>
              </nav>

              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="p-6 flex-none space-y-2.5">
                {user ? (
                  <button onClick={() => { logout(); nav('home'); }} className="w-full text-red-400 font-medium py-3.5 rounded-full text-sm border border-red-400/30 hover:bg-red-500/10 transition-all">
                    Sign Out
                  </button>
                ) : null}
                <button onClick={() => nav('shop')} className="w-full bg-lime text-white font-medium py-4 rounded-full text-sm hover:opacity-90 active:scale-[0.98] transition-all">
                  Shop All Products
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function PagesDropdown({ onNavigate, scrolled }: { onNavigate: (page: string) => void; scrolled?: boolean }) {
  return (
    <div className="flex gap-8">
      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="w-52 flex-none flex items-start">
        <p className={`font-serif text-2xl leading-snug text-white`}>Premium grooming and wellness — and for good reason.</p>
      </motion.div>
      <div className="flex gap-4 flex-1">
        {pagesImages.map((item, i) => (
          <motion.button key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="flex-1 group text-left" onClick={() => onNavigate(item.page)}>
            <div className={`rounded-xl overflow-hidden aspect-[4/3] mb-2.5 bg-white/10`}>
              <img src={item.image} alt={item.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-sm font-medium text-white/90 group-hover:text-white`}>{item.label}</span>
              <span className={`w-5 h-5 rounded-full border flex items-center justify-center group-hover:bg-lime group-hover:border-lime transition-all border-white/30`}>
                <ArrowRight className={`w-2.5 h-2.5 text-white`} />
              </span>
            </div>
          </motion.button>
        ))}
      </div>
      <div className={`w-36 flex-none border-l pl-6 border-white/10`}>
        <ul className="space-y-3">
          {pagesLinks.map((link, i) => (
            <motion.li key={link.label} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06, duration: 0.28 }}>
              <button onClick={() => onNavigate(link.page)} className={`text-sm transition-colors text-left hover:translate-x-0.5 inline-block text-white/60 hover:text-white`}>
                {link.label}
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ShopDropdown({ onNavigate, scrolled }: { onNavigate: (page: string) => void; scrolled?: boolean }) {
  const shopItems = [
    { label: 'All Products', page: 'shop' },
    { label: 'Best Sellers', page: 'shop' },
    { label: 'New Arrivals', page: 'shop' },
    { label: 'Bundles', page: 'shop' },
    { label: 'Sale', page: 'shop' },
  ];

  const shopFeatured = [
    { label: 'CORE Multivitamin', desc: 'Daily Foundation', image: '/new_assets/products/core/core.png', page: 'shop' },
    { label: 'IGNITE Performance', desc: 'Peak Energy', image: '/new_assets/products/ignite/ignite.png', page: 'shop' },
  ];

  return (
    <div className="flex gap-10">
      <div className="w-56 flex-none">
        <ul className="space-y-1">
          {shopItems.map((item, i) => (
            <motion.li key={item.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, duration: 0.25 }}>
              <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all text-left active:scale-[0.98] text-white/70 hover:bg-white/10 hover:text-white`} onClick={() => onNavigate(item.page)}>
                {item.label}
                <ChevronRight className={`w-3.5 h-3.5 text-white/40`} />
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="flex gap-4 flex-1">
        {shopFeatured.map((item, i) => (
          <motion.button key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.3 }} className="flex-1 group text-left flex gap-4 items-center bg-white/5 border border-white/5 hover:bg-white/10 p-3.5 rounded-2xl transition-all" onClick={() => onNavigate(item.page)}>
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center p-1.5 flex-none bg-white shadow-sm`}>
              <img src={item.image} alt={item.label} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div>
              <span className={`text-sm font-semibold block leading-tight text-white`}>{item.label}</span>
              <span className={`text-xs block mt-1 text-white/50`}>{item.desc}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function CollectionsDropdown({ onNavigate, scrolled }: { onNavigate: (page: string) => void; scrolled?: boolean }) {
  const collectionsItems = [
    { label: 'Hair & Beard Care', page: 'shop' },
    { label: 'Grooming', page: 'shop' },
    { label: 'Vitamins & Supplements', page: 'shop' },
    { label: 'Personal Care', page: 'shop' },
    { label: 'Performance', page: 'shop' },
  ];

  const collectionsFeatured = [
    { label: 'BeardForge Oil', desc: 'Growth & Density', image: '/new_assets/products/beardforge/beardforge_oil.png', page: 'shop' },
    { label: 'TitanWash Dark Woods', desc: 'Cedar & Vetiver Scent', image: '/new_assets/products/darkwoods/darkwoods.png', page: 'shop' },
  ];

  return (
    <div className="flex gap-10">
      <div className="w-56 flex-none">
        <ul className="space-y-1">
          {collectionsItems.map((item, i) => (
            <motion.li key={item.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, duration: 0.25 }}>
              <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all text-left active:scale-[0.98] text-white/70 hover:bg-white/10 hover:text-white`} onClick={() => onNavigate(item.page)}>
                {item.label}
                <ChevronRight className={`w-3.5 h-3.5 text-white/40`} />
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="flex gap-4 flex-1">
        {collectionsFeatured.map((item, i) => (
          <motion.button key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.3 }} className="flex-1 group text-left flex gap-4 items-center bg-white/5 border border-white/5 hover:bg-white/10 p-3.5 rounded-2xl transition-all" onClick={() => onNavigate(item.page)}>
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center p-1.5 flex-none bg-white shadow-sm`}>
              <img src={item.image} alt={item.label} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div>
              <span className={`text-sm font-semibold block leading-tight text-white`}>{item.label}</span>
              <span className={`text-xs block mt-1 text-white/50`}>{item.desc}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
