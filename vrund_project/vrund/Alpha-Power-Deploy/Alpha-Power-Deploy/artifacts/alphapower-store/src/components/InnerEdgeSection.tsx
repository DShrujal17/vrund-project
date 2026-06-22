import { useState } from 'react';
import { ShoppingCart, ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useContent, getProductImage } from '../context/ContentContext';
import { useEditMode } from '../context/EditModeContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

const products = [
  {
    id: 2,
    label: 'Foundation',
    name: 'CORE',
    subtitle: "Daily Men's Multivitamin",
    category: 'Vitamin',
    price: 44,
    image: '/new_assets/products/core/core.png',
    pillsImage: '/new_assets/products/core/core_pills.png',
    hoverImageKey: 'p2_hover' as const,
    accentBg: '#EFF6FF',
    accentColor: '#2563EB',
    benefits: [
      '22 essential vitamins & minerals',
      'Testosterone & hormone support',
      'Third-party tested for purity',
    ],
    stat: '32 capsules · 30-day supply',
  },
  {
    id: 3,
    label: 'Performance',
    name: 'IGNITE',
    subtitle: 'Performance Capsules',
    category: 'Supplement',
    price: 52,
    image: '/new_assets/products/ignite/ignite.png',
    pillsImage: '/new_assets/products/ignite/ignite_pills.png',
    hoverImageKey: 'p3_hover' as const,
    accentBg: '#ECFDF5',
    accentColor: '#065F46',
    benefits: [
      'Clinically dosed — no proprietary blends',
      'Delays lactic acid build-up',
      'Sustained focus, zero crash',
    ],
    stat: '32 capsules · 30-day supply',
  },
];

export default function InnerEdgeSection({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { addItem } = useCart();
  const { content } = useContent();
  const { isEditMode } = useEditMode();
  const ie = content.innerEdge;

  return (
    <section className="py-16 sm:py-20 bg-cream overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-[0.25em] text-gray-400 uppercase mb-3"
          >
            <EditableText section="innerEdge" field="eyebrow">{ie.eyebrow}</EditableText>
          </motion.p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl text-gray-900"
            >
              <EditableText section="innerEdge" field="heading">{ie.heading}</EditableText>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-sm text-gray-500 max-w-md hidden sm:block"
            >
              <EditableText section="innerEdge" field="subtitle" multiline>{ie.subtitle}</EditableText>
            </motion.p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer group"
              style={{
                boxShadow: hoveredId === p.id ? '0 12px 36px rgba(0,0,0,0.09)' : '0 1px 4px rgba(0,0,0,0.04)',
                transition: 'box-shadow 0.3s ease',
              }}
              onClick={() => onNavigate?.('product', p.id)}
            >
              {/* Image area */}
              <div
                className="relative h-56 sm:h-64 flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: p.accentBg }}
              >
                <div className="absolute inset-0 opacity-[0.12]">
                  <img src={p.pillsImage} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5">
                  <span className="text-[10px] font-medium text-gray-600">{p.stat}</span>
                </div>
                <span
                  className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: `${p.accentColor}15`, color: p.accentColor }}
                >
                  {p.label}
                </span>
                {/* Default image — fades out on hover (disabled in edit mode) */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-opacity duration-400"
                  style={{ opacity: isEditMode ? 1 : (hoveredId === p.id ? 0 : 1) }}
                >
                  <EditableImage
                    section="productImages"
                    field={`p${p.id}`}
                    src={getProductImage(content, p.id) || p.image}
                    alt={p.name}
                    className="relative z-10 h-44 w-auto object-contain drop-shadow-md"
                    wrapperClassName="flex items-center justify-center"
                    hoverField={p.hoverImageKey}
                    hoverSrc={(content.productImages as Record<string, string>)[p.hoverImageKey] || p.pillsImage}
                  />
                </div>
                {/* Hover image — pills/oil — fades in on hover (hidden in edit mode) */}
                {!isEditMode && (
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-opacity duration-400"
                    style={{ opacity: hoveredId === p.id ? 1 : 0, pointerEvents: 'none' }}
                  >
                    <img
                      src={(content.productImages as Record<string, string>)[p.hoverImageKey] || p.pillsImage}
                      alt={`${p.name} details`}
                      className="h-48 w-auto object-contain drop-shadow-lg transform scale-95 group-hover:scale-100 transition-transform duration-500"
                    />
                  </div>
                )}
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem({ id: p.id, name: `${p.name} ${p.subtitle}`, price: p.price, image: p.image });
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: hoveredId === p.id ? 1 : 0, y: hoveredId === p.id ? 0 : 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-forest-900 active:scale-90"
                >
                  <ShoppingCart className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Info */}
              <div className="p-5">
                <p className="text-xs text-gray-400 mb-1">{p.category}</p>
                <h3 className="font-serif text-2xl text-gray-900 mb-0.5 group-hover:text-forest-700 transition-colors">
                  {p.name}
                </h3>
                <p className="text-xs text-gray-400 mb-4">{p.subtitle}</p>
                <div className="space-y-2 mb-5">
                  {p.benefits.map((b, j) => (
                    <motion.div
                      key={b}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.06 + 0.15, duration: 0.35 }}
                      className="flex items-center gap-2"
                    >
                      <span
                        className="flex-none w-4 h-4 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${p.accentColor}15` }}
                      >
                        <Check className="w-2.5 h-2.5" style={{ color: p.accentColor }} />
                      </span>
                      <span className="text-xs text-gray-600">{b}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-900">${p.price}.00</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem({ id: p.id, name: `${p.name} ${p.subtitle}`, price: p.price, image: p.image });
                    }}
                    className="text-xs font-medium px-4 py-1.5 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stack bundle bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-5 bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center p-1">
                <EditableImage section="productImages" field="p2" src={getProductImage(content, 2) || '/new_assets/products/core/core.png'} alt="" className="w-full h-full object-contain mix-blend-multiply" wrapperClassName="w-full h-full" />
              </div>
              <div className="w-10 h-10 rounded-full bg-green-50 border-2 border-white flex items-center justify-center p-1">
                <EditableImage section="productImages" field="p3" src={getProductImage(content, 3) || '/new_assets/products/ignite/ignite.png'} alt="" className="w-full h-full object-contain mix-blend-multiply" wrapperClassName="w-full h-full" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">The Inner Edge Stack</p>
              <p className="text-xs text-gray-500">CORE + IGNITE · Save 15% with code STACK15</p>
            </div>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <div>
              <p className="text-xs text-gray-400 line-through text-right">$96.00</p>
              <p className="text-base font-bold text-gray-900">$82.00</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                addItem({ id: 2, name: "CORE Daily Men's Multivitamin", price: 44, image: '/new_assets/products/core/core.png' });
                addItem({ id: 3, name: 'IGNITE Performance Capsules', price: 52, image: '/new_assets/products/ignite/ignite.png' });
              }}
              className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-forest-900 transition-colors whitespace-nowrap"
            >
              Add Stack
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
