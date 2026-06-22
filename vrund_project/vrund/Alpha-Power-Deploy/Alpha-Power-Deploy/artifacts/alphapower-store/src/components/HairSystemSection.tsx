import { useState } from 'react';
import { Check, ShoppingCart, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useContent, getProductImage } from '../context/ContentContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

const products = [
  {
    id: 1,
    label: 'For the Beard',
    name: 'BeardForge',
    subtitle: 'Beard Growth & Density Oil',
    category: 'Hair Care',
    price: 48,
    image: '/new_assets/products/beardforge/beardforge.png',
    accentBg: '#FEF3C7',
    accentColor: '#92400E',
    benefits: [
      'Stimulates dormant follicles in patchy areas',
      'Thickens and conditions beard hair',
      'Visible results in 4–6 weeks',
    ],
    ingredient: 'Castor Oil · Peppermint Extract · Vitamin E',
  },
  {
    id: 5,
    label: 'For the Scalp',
    name: 'RootForce',
    subtitle: 'Hair Growth Support Oil',
    category: 'Hair Care',
    price: 58,
    image: '/new_assets/products/rootforce/rootforce.png',
    accentBg: '#DBEAFE',
    accentColor: '#1D4ED8',
    benefits: [
      'Targets root-level thinning at the hairline',
      'Increases scalp microcirculation',
      'Visibly thicker hair in 8 weeks',
    ],
    ingredient: 'Rosemary Extract · Saw Palmetto · Biotin',
  },
];

export default function HairSystemSection({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { addItem } = useCart();
  const { content } = useContent();
  const hs = content.hairSystem;

  return (
    <section className="py-16 sm:py-20 bg-[#F4F6F2] overflow-hidden">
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
            <EditableText section="hairSystem" field="eyebrow">{hs.eyebrow}</EditableText>
          </motion.p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl text-gray-900"
            >
              <EditableText section="hairSystem" field="heading">{hs.heading}</EditableText>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-sm text-gray-500 max-w-md hidden sm:block"
            >
              <EditableText section="hairSystem" field="subheading" multiline>{hs.subheading}</EditableText>
            </motion.p>
          </div>
        </div>

        {/* Product cards */}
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
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
              style={{
                boxShadow: hoveredId === p.id ? '0 12px 36px rgba(0,0,0,0.09)' : '0 1px 4px rgba(0,0,0,0.04)',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              <div className="flex gap-0">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35 }}
                  className="flex-none w-40 sm:w-48 cursor-pointer flex items-center justify-center p-6"
                  style={{ backgroundColor: p.accentBg }}
                  onClick={() => onNavigate?.('product', p.id)}
                >
                  <EditableImage
                    section="productImages"
                    field={`p${p.id}`}
                    src={getProductImage(content, p.id) || p.image}
                    alt={p.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                    style={{ maxHeight: 160 }}
                    wrapperClassName="w-full h-full flex items-center justify-center"
                  />
                </motion.div>

                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <span
                      className="inline-block text-[10px] font-semibold tracking-wider uppercase mb-2 px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: `${p.accentColor}12`, color: p.accentColor }}
                    >
                      {p.label}
                    </span>
                    <h3
                      className="font-serif text-2xl text-gray-900 mb-0.5 cursor-pointer hover:text-forest-700 transition-colors"
                      onClick={() => onNavigate?.('product', p.id)}
                    >
                      {p.name}
                    </h3>
                    <p className="text-xs text-gray-400 mb-3">{p.subtitle}</p>
                    <p className="text-[10px] font-medium text-gray-500 leading-relaxed">{p.ingredient}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-base font-semibold text-gray-900">${p.price}.00</span>
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      onClick={() => addItem({ id: p.id, name: `${p.name} ${p.subtitle}`, price: p.price, image: p.image })}
                      className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-forest-900 transition-colors active:scale-90"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-1">
                <div className="border-t border-gray-50 pt-4 space-y-2">
                  {p.benefits.map((b, j) => (
                    <motion.div
                      key={b}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.06 + 0.15, duration: 0.35 }}
                      className="flex items-center gap-2.5"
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
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bundle bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-5 bg-gray-50 border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-amber-50 border-2 border-white flex items-center justify-center p-1">
                <EditableImage section="productImages" field="p1" src={getProductImage(content, 1) || '/new_assets/products/beardforge/beardforge.png'} alt="" className="w-full h-full object-contain mix-blend-multiply" wrapperClassName="w-full h-full" />
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center p-1">
                <EditableImage section="productImages" field="p5" src={getProductImage(content, 5) || '/new_assets/products/rootforce/rootforce.png'} alt="" className="w-full h-full object-contain mix-blend-multiply" wrapperClassName="w-full h-full" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">The Growth System Bundle</p>
              <p className="text-xs text-gray-500">BeardForge + RootForce · Save 15% with code GROW15</p>
            </div>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <div>
              <p className="text-xs text-gray-400 line-through text-right">$106.00</p>
              <p className="text-base font-bold text-gray-900">$90.00</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                addItem({ id: 1, name: 'BeardForge Beard Growth & Density Oil', price: 48, image: '/new_assets/products/beardforge/beardforge.png' });
                addItem({ id: 5, name: 'RootForce Hair Growth Support Oil', price: 58, image: '/new_assets/products/rootforce/rootforce.png' });
              }}
              className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-forest-900 transition-colors whitespace-nowrap"
            >
              Add Both
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
