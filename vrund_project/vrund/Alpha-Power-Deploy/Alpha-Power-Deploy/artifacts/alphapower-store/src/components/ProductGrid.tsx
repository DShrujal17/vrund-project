import { useState, useRef } from 'react';
import { ShoppingCart, ChevronLeft, ChevronRight, Plus, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useContent } from '../context/ContentContext';
import { useProducts, type Product } from '../context/ProductContext';
import { useEditMode } from '../context/EditModeContext';
import { useAuth } from '../context/AuthContext';
import EditableText from './EditableText';
import EditableProductImage from './EditableProductImage';

const categories = ['Best Sellers', 'New Arrivals'];

const badgeStyles: Record<string, string> = {
  'Best Sellers': 'bg-forest-900',
  New: 'bg-lime',
  Sale: 'bg-red-500',
};

export default function ProductGrid({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const [activeTab, setActiveTab] = useState('Best Sellers');
  const scrollRef = useRef<HTMLDivElement>(null);
  const { content } = useContent();
  const { products } = useProducts();

  const getProductTab = (p: Product) => {
    if (p.badge === 'Best Sellers') return 'Best Sellers';
    if (p.badge === 'New' || p.id >= 7) return 'New Arrivals';
    return 'Best Sellers'; // default fallback
  };

  const filtered = products.filter((p) => getProductTab(p) === activeTab);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-cream overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-10 gap-4 flex-wrap">
          <motion.h2
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900"
          >
            <EditableText section="productGrid" field="heading">{content.productGrid.heading}</EditableText>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 font-sans"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 active:scale-95 ${
                  activeTab === cat
                    ? 'bg-gray-900 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100 hover:shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="relative">
          <div ref={scrollRef} className="flex gap-5 overflow-x-auto scrollbar-hide pb-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProductCard product={product} onNavigate={onNavigate} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-xl hover:scale-110 active:scale-95 transition-all hidden lg:flex"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-xl hover:scale-110 active:scale-95 transition-all hidden lg:flex"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onNavigate }: { product: Product; onNavigate?: (page: string, id?: number) => void }) {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();
  const { isEditMode } = useEditMode();
  const { toggleWishlist, isInWishlist } = useAuth();

  const resolvedHoverSrc = product.hoverImage || '';

  return (
    <motion.div
      className="flex-none w-56 sm:w-64 cursor-pointer group font-sans"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate?.('product', product.id)}
    >
      <div
        className="relative bg-gray-50 rounded-2xl overflow-hidden aspect-square mb-4 flex items-center justify-center p-5 transition-shadow duration-300"
        style={{ boxShadow: hovered ? '0 12px 36px rgba(0,0,0,0.12)' : '0 0 0 rgba(0,0,0,0)' }}
      >
        {product.badge && (
          <span className={`absolute top-3 left-3 z-10 px-3 py-1 text-xs font-medium text-white rounded-full ${badgeStyles[product.badge] || 'bg-gray-900'}`}>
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
        <div className="w-full h-full relative flex items-center justify-center">
          {/* Main Image */}
          <div className={`w-full h-full flex items-center justify-center transition-opacity duration-[350ms] ${hovered && resolvedHoverSrc && !isEditMode ? 'opacity-0' : 'opacity-100'}`}>
            <EditableProductImage
              productId={product.id}
              field="image"
              hoverField="hoverImage"
              src={product.image}
              hoverSrc={resolvedHoverSrc}
              alt={product.name}
              className="w-full h-full object-contain transition-transform duration-[450ms] group-hover:scale-[1.08] mix-blend-multiply"
              wrapperClassName="w-full h-full flex items-center justify-center"
            />
          </div>
          {/* Hover Image */}
          {resolvedHoverSrc && !isEditMode && (
            <div className={`absolute inset-0 flex items-center justify-center transition-all duration-[350ms] p-5 ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
              <img
                src={resolvedHoverSrc}
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
          )}
        </div>
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
          }}
          disabled={!product.inStock}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.22 }}
          className="absolute bottom-3 right-3 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-forest-900 active:scale-90 transition-colors disabled:opacity-50"
        >
          <ShoppingCart className="w-4 h-4" />
        </motion.button>
      </div>
      <div>
        <p className="text-xs text-gray-500 mb-0.5">{product.category}</p>
        <h3 className="font-medium text-gray-900 text-sm leading-snug group-hover:text-forest-700 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-sm font-medium ${product.originalPrice ? 'text-red-500' : 'text-gray-900'}`}>
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${(product.originalPrice as number).toFixed(2)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
