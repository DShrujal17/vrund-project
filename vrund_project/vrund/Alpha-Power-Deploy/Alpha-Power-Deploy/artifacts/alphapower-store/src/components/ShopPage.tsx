import { useState, useEffect, useRef } from 'react';
import { SlidersHorizontal, Grid3X3, LayoutGrid, ChevronDown, ChevronUp, Plus, ChevronRight, ChevronLeft, X, Search, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useContent } from '../context/ContentContext';
import { useProducts, type Product } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import EditableImage from './EditableImage';
import EditableText from './EditableText';
import EditableProductImage from './EditableProductImage';

const sizes = ['24 Capsule', '32 Capsules'];
const PER_PAGE = 9;

const badgeStyles: Record<string, string> = {
  Sale: 'bg-red-500 text-white',
  'Best Sellers': 'bg-forest-900 text-white',
  New: 'bg-lime text-white',
};

type FilterSection = 'availability' | 'price' | 'size' | 'brand';

export default function ShopPage({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const { products, categories: brands } = useProducts();
  const [gridView, setGridView] = useState<'3' | '2'>('3');
  const [sort, setSort] = useState('Best selling');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<Set<FilterSection>>(new Set());
  const [selectedSizes, setSelectedSizes] = useState<Set<string>>(new Set());
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [inStockOnly, setInStockOnly] = useState(false);

  const maxProductPrice = products.length > 0 ? Math.ceil(Math.max(...products.map(p => p.price))) : 100;
  const [maxPrice, setMaxPrice] = useState(maxProductPrice);

  // Sync maxPrice if maxProductPrice changes or loads
  useEffect(() => {
    setMaxPrice(maxProductPrice);
  }, [maxProductPrice]);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { content } = useContent();

  // Lock scroll when mobile filters open
  useEffect(() => {
    if (mobileFiltersOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileFiltersOpen]);

  const toggleSection = (s: FilterSection) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      next.has(s) ? next.delete(s) : next.add(s);
      return next;
    });
  };

  const toggleSize = (s: string) => {
    setSelectedSizes((prev) => { const n = new Set(prev); n.has(s) ? n.delete(s) : n.add(s); return n; });
    setPage(1);
  };

  const toggleBrand = (b: string) => {
    setSelectedBrands((prev) => { const n = new Set(prev); n.has(b) ? n.delete(b) : n.add(b); return n; });
    setPage(1);
  };

  const clearFilters = () => {
    setSelectedSizes(new Set());
    setSelectedBrands(new Set());
    setInStockOnly(false);
    setMaxPrice(maxProductPrice);
    setPage(1);
  };

  const activeFilterCount = selectedSizes.size + selectedBrands.size + (inStockOnly ? 1 : 0) + (maxPrice < maxProductPrice ? 1 : 0);

  const filtered = products.filter((p) => {
    if (inStockOnly && !p.inStock) return false;
    if (p.price > maxPrice) return false;
    if (selectedSizes.size > 0 && !selectedSizes.has(p.size)) return false;
    if (selectedBrands.size > 0 && !selectedBrands.has(p.category)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'Price: low to high') return a.price - b.price;
    if (sort === 'Price: high to low') return b.price - a.price;
    if (sort === 'Newest') return b.id - a.id;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / PER_PAGE);
  const paginated = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const filterPanel = (
    <div className="space-y-0">
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="text-xs font-medium text-red-500 hover:text-red-700 transition-colors mb-4 flex items-center gap-1"
        >
          <X className="w-3 h-3" /> Clear all filters ({activeFilterCount})
        </button>
      )}
      <FilterAccordion title="Availability" open={!collapsed.has('availability')} onToggle={() => toggleSection('availability')}>
        <label className="flex items-center justify-between py-1.5 cursor-pointer group">
          <div className="flex items-center gap-2.5">
            <input type="checkbox" checked={inStockOnly} onChange={(e) => { setInStockOnly(e.target.checked); setPage(1); }} className="w-4 h-4 rounded border-gray-300 accent-forest-900 cursor-pointer" />
            <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">In stock</span>
          </div>
          <span className="text-sm text-gray-400">{products.filter((p) => p.inStock).length}</span>
        </label>
        <label className="flex items-center justify-between py-1.5 cursor-pointer group">
          <div className="flex items-center gap-2.5">
            <input type="checkbox" disabled className="w-4 h-4 rounded border-gray-300 cursor-not-allowed opacity-50" />
            <span className="text-sm text-gray-400">Out of stock</span>
          </div>
          <span className="text-sm text-gray-400">{products.filter((p) => !p.inStock).length}</span>
        </label>
      </FilterAccordion>

      <FilterAccordion title="Price" open={!collapsed.has('price')} onToggle={() => toggleSection('price')}>
        <p className="text-xs text-gray-500 mb-3">Up to <span className="font-medium text-gray-900">${maxPrice}.00</span></p>
        <input type="range" min={0} max={maxProductPrice} value={maxPrice} onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }} className="w-full accent-gray-900 cursor-pointer" />
        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center border border-gray-200 rounded-lg px-2 py-1.5 flex-1 bg-gray-50">
            <span className="text-xs text-gray-400 mr-1">$</span>
            <span className="text-sm text-gray-700">0</span>
          </div>
          <div className="flex items-center border border-gray-200 rounded-lg px-2 py-1.5 flex-1 bg-gray-50">
            <span className="text-xs text-gray-400 mr-1">$</span>
            <span className="text-sm text-gray-700">{maxPrice.toFixed(2)}</span>
          </div>
        </div>
      </FilterAccordion>

      <FilterAccordion title="Size" open={!collapsed.has('size')} onToggle={() => toggleSection('size')}>
        {sizes.map((s) => (
          <label key={s} className="flex items-center justify-between py-1.5 cursor-pointer group">
            <div className="flex items-center gap-2.5">
              <input type="checkbox" checked={selectedSizes.has(s)} onChange={() => toggleSize(s)} className="w-4 h-4 rounded border-gray-300 accent-forest-900 cursor-pointer" />
              <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{s}</span>
            </div>
            <span className="text-sm text-gray-400">{products.filter((p) => p.size === s).length}</span>
          </label>
        ))}
      </FilterAccordion>

      <FilterAccordion title="Category" open={!collapsed.has('brand')} onToggle={() => toggleSection('brand')}>
        {brands.map((b) => (
          <label key={b} className="flex items-center justify-between py-1.5 cursor-pointer group">
            <div className="flex items-center gap-2.5">
              <input type="checkbox" checked={selectedBrands.has(b)} onChange={() => toggleBrand(b)} className="w-4 h-4 rounded border-gray-300 accent-forest-900 cursor-pointer" />
              <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{b}</span>
            </div>
            <span className="text-sm text-gray-400">{products.filter((p) => p.category === b).length}</span>
          </label>
        ))}
      </FilterAccordion>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream pt-[106px]">
      {/* Breadcrumb */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500 animate-fadeInDown">
          <button className="hover:text-gray-900 transition-colors" onClick={() => onNavigate?.('home')}>Home</button>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">Shop All</span>
        </nav>
      </div>

      {/* Shop hero banner */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mb-8 animate-scaleIn">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-44 sm:h-64">
          <EditableImage section="shopPage" field="heroImage" src={content.shopPage.heroImage || '/new_assets/hero/hero_pc.png'} alt="Shop All" className="absolute inset-0 w-full h-full object-cover" isAbsolute />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
            <h1 className="font-serif text-3xl sm:text-5xl mb-2 sm:mb-3">
              <EditableText section="shopPage" field="heading">{content.shopPage.heading}</EditableText>
            </h1>
            <div className="text-xs sm:text-sm text-white/80 max-w-lg hidden sm:block">
              <EditableText section="shopPage" field="subheading" multiline>{content.shopPage.subheading}</EditableText>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pb-20">
        {/* Search Bar */}
        <div className="mb-6 animate-fadeInDown">
          <div className={`relative flex items-center transition-all duration-300 ${
            searchFocused
              ? 'shadow-[0_4px_32px_rgba(0,0,0,0.12)]'
              : 'shadow-[0_2px_12px_rgba(0,0,0,0.06)]'
          }`}
            style={{ borderRadius: 16 }}
          >
            <Search className="absolute left-4 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search products, categories..."
              className={`w-full pl-11 pr-10 py-3.5 text-sm bg-white/90 backdrop-blur-md border outline-none transition-all duration-300 ${
                searchFocused
                  ? 'border-forest-400 bg-white'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              style={{ borderRadius: 16 }}
            />
            {searchQuery && (
              <button
                onClick={() => { setSearchQuery(''); setPage(1); searchRef.current?.focus(); }}
                className="absolute right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="text-xs text-gray-500 mt-2 ml-1">
              {sorted.length === 0 ? 'No products found' : `${sorted.length} result${sorted.length === 1 ? '' : 's'} for "${searchQuery}"`}
            </p>
          )}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 gap-3 flex-wrap animate-fadeInUp">
          <div className="flex items-center gap-3">
            {/* Mobile filter toggle */}
            <button
              className="flex items-center gap-2 border border-gray-200 rounded-2xl px-4 py-2 text-sm font-medium text-gray-700 hover:border-gray-400 hover:bg-white bg-white/80 backdrop-blur-sm active:scale-[0.97] transition-all relative shadow-sm"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 bg-lime text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-bounceIn">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <span className="text-sm text-gray-500">{sorted.length} products</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 hidden sm:inline">Sort by</span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => { setSort(e.target.value); setPage(1); }}
                  className="appearance-none border border-gray-200 rounded-2xl px-3 sm:px-4 py-2 pr-7 text-sm text-gray-700 bg-white/90 backdrop-blur-sm cursor-pointer outline-none focus:border-gray-400 transition-colors shadow-sm"
                >
                  {['Best selling', 'Newest', 'Price: low to high', 'Price: high to low'].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1">
              <span className="text-sm text-gray-500 mr-1">View as</span>
              <button onClick={() => setGridView('3')} className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${gridView === '3' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setGridView('2')} className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${gridView === '2' ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop: products grid */}
        <motion.div
          layout
          className={`grid gap-4 sm:gap-5 ${
            gridView === '3'
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {paginated.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center py-24 text-gray-500"
              >
                <p className="text-lg font-medium mb-2">No products found</p>
                <p className="text-sm mb-4">Try adjusting your filters</p>
                <button onClick={clearFilters} className="text-sm font-medium text-forest-900 underline underline-offset-2">Clear filters</button>
              </motion.div>
            ) : (
              paginated.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ShopProductCard product={product} onNavigate={onNavigate} />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12 animate-fadeInUp">
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-sm text-gray-600 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.95]">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => setPage(n)} className={`w-9 h-9 rounded-full text-sm font-medium transition-all active:scale-[0.95] ${n === page ? 'bg-gray-900 text-white scale-105' : 'border border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-white'}`}>
                {n}
              </button>
            ))}
            <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="flex items-center gap-1 px-4 h-9 rounded-full border border-gray-200 text-sm text-gray-600 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.95]">
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Customer Reviews & Ratings Section */}
        <div className="mt-20 border-t border-gray-200 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 font-sans">
            {/* Left Summary Box */}
            <div className="lg:col-span-4 space-y-5">
              <h2 className="font-serif text-3xl text-gray-900 leading-tight">Customer Reviews</h2>
              <div className="flex items-center gap-3">
                <span className="text-5xl font-bold text-gray-900 leading-none">4.9</span>
                <div>
                  <div className="flex text-yellow-400 gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg key={s} className="w-4.5 h-4.5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">Based on 2,548 verified ratings</p>
                </div>
              </div>
              
              <div className="space-y-2.5 pt-2 max-w-[280px]">
                {[
                  { stars: 5, percentage: 92 },
                  { stars: 4, percentage: 6 },
                  { stars: 3, percentage: 1 },
                  { stars: 2, percentage: 0 },
                  { stars: 1, percentage: 1 },
                ].map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-8 text-gray-500 font-medium">{row.stars} star</span>
                    <div className="flex-1 h-2 bg-gray-200/60 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400" style={{ width: `${row.percentage}%` }} />
                    </div>
                    <span className="w-8 text-right text-gray-400 font-medium">{row.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Reviews List */}
            <div className="lg:col-span-8 space-y-6">
              {[
                { name: 'David K.', rating: 5, date: 'June 14, 2026', title: 'Highly recommend CORE daily', body: 'CORE daily multivitamin has completely solved my morning fatigue. I take it with breakfast every day and have felt more focused and energised than ever before.' },
                { name: 'Alex M.', rating: 5, date: 'June 10, 2026', title: 'Beard growth is real!', body: 'Have been using BeardForge oil for 6 weeks and my patchy areas are filling in. Smells amazing too, not greasy at all.' },
                { name: 'Michael T.', rating: 4, date: 'June 03, 2026', title: 'Excellent shower gels', body: 'The TitanWash Ice Storm gel is incredibly refreshing after a workout. Only dock 1 star because it was sold out for a week, but worth the wait.' }
              ].map((rev, i) => (
                <div key={i} className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100/80 shadow-sm space-y-2.5 hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{rev.name}</span>
                      <span className="text-[9px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-bold">Verified Buyer</span>
                    </div>
                    <span className="text-xs text-gray-400">{rev.date}</span>
                  </div>
                  <div className="flex text-yellow-400 gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, s) => (
                      <svg key={s} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <h4 className="font-serif text-base text-gray-900 font-semibold">{rev.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{rev.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile + Desktop Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/40 z-[70] backdrop-blur-sm"
              onClick={() => setMobileFiltersOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 36 }}
              className="fixed bottom-0 left-0 right-0 z-[71] bg-white rounded-t-3xl shadow-2xl max-h-[85vh] overflow-hidden flex flex-col
                         lg:top-0 lg:bottom-auto lg:right-auto lg:w-80 lg:max-h-screen lg:rounded-none lg:rounded-r-3xl"
              style={{ '--tw-shadow': '0 -8px 40px rgba(0,0,0,0.18)' } as React.CSSProperties}
            >
              {/* Handle bar (mobile) */}
              <div className="flex justify-center pt-3 pb-1 lg:hidden">
                <div className="w-10 h-1 bg-gray-200 rounded-full" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 font-sans">
                <h3 className="font-serif text-xl text-gray-900">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors active:scale-95">
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {/* Filter content */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {filterPanel}
              </div>

              {/* Apply button */}
              <div className="px-6 py-5 border-t border-gray-100 bg-white font-sans">
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full bg-forest-900 text-white font-medium py-4 rounded-full hover:bg-forest-800 active:scale-[0.98] transition-all text-sm"
                >
                  Show {sorted.length} products
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterAccordion({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <div className="border-b border-gray-200 py-4 font-sans">
      <button className="flex items-center justify-between w-full text-left" onClick={onToggle}>
        <span className="font-medium text-gray-900">{title}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ShopProductCard({ product, onNavigate }: { product: Product; onNavigate?: (page: string, id?: number) => void }) {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useAuth();

  return (
    <motion.div
      className="group cursor-pointer font-sans"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onNavigate?.('product', product.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative bg-gray-50 rounded-2xl overflow-hidden aspect-square mb-3 flex items-center justify-center p-4 sm:p-5" style={{ boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.10)' : '0 0 0 rgba(0,0,0,0)', transition: 'box-shadow 0.3s ease' }}>
        {product.badge && (
          <span className={`absolute top-3 left-3 z-10 px-3 py-1 text-xs font-medium rounded-full ${badgeStyles[product.badge] ?? 'bg-gray-200 text-gray-700'}`}>
            {product.badge}
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 bg-white/80 hover:bg-white text-gray-500 hover:text-pink-500 rounded-full flex items-center justify-center transition-all shadow-sm"
          title="Toggle Wishlist"
        >
          <motion.div
            key={isInWishlist(product.id) ? 'loved' : 'unloved'}
            initial={{ scale: 0.8 }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ type: 'spring', duration: 0.4 }}
          >
            <Heart className={`w-4.5 h-4.5 ${isInWishlist(product.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`} />
          </motion.div>
        </button>
        <EditableProductImage
          productId={product.id}
          field="image"
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-[400ms] group-hover:scale-[1.07] mix-blend-multiply"
          wrapperClassName="w-full h-full flex items-center justify-center"
        />
        <motion.div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.22 }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); addItem({ id: product.id, name: product.name, price: product.price, image: product.image }); }}
            className="flex items-center gap-2 bg-gray-900 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-forest-900 active:scale-[0.97] transition-all"
          >
            Add To Cart
            <span className="w-5 h-5 rounded-full border border-white/50 flex items-center justify-center">
              <Plus className="w-3 h-3" />
            </span>
          </button>
        </motion.div>
      </div>
      <p className="text-xs text-gray-500 mb-0.5">{product.category}</p>
      <h3 className="text-sm font-medium text-gray-900 leading-snug group-hover:text-forest-700 transition-colors">{product.name}</h3>
      <div className="flex items-center gap-1.5 my-1 flex-wrap">
        <div className="flex text-yellow-400">
          {[1, 2, 3, 4, 5].map((s) => (
            <svg key={s} className="w-3 h-3 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-[10px] text-gray-400 font-medium">(4.9 · {120 + (product.id * 17) % 150} reviews)</span>
      </div>
      <p className="text-sm text-gray-805 mt-0.5 font-medium">${product.price.toFixed(2)}</p>
    </motion.div>
  );
}
