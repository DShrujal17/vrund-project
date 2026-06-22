import { useState } from 'react';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useContent, getProductImage } from '../context/ContentContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

const featured = [
  {
    id: 1,
    label: 'Hair Care',
    name: 'BeardForge',
    subtitle: 'Beard Growth & Density Oil',
    detail: 'Castor Oil penetrates deep into follicles to stimulate density. Peppermint Extract boosts circulation. Visibly fuller beard in 6 weeks.',
    price: 48,
    badge: 'Best Seller',
    badgeBg: 'bg-forest-900 text-white',
    image: '/new_assets/products/beardforge/beardforge.png',
    accentBg: '#FEF3C7',
    accentColor: '#92400E',
    ingredients: ['Castor Oil', 'Peppermint', 'Vitamin E'],
    stat: '86%',
    statLabel: 'saw fuller beard',
    page: 1,
  },
  {
    id: 2,
    label: 'Vitamin',
    name: 'CORE',
    subtitle: "Daily Men's Multivitamin",
    detail: '22 vitamins and minerals formulated for male biochemistry — testosterone support, energy metabolism, and immune defence.',
    price: 44,
    badge: 'Daily Essential',
    badgeBg: 'bg-blue-100 text-blue-800',
    image: '/new_assets/products/core/core.png',
    accentBg: '#EFF6FF',
    accentColor: '#2563EB',
    ingredients: ['Zinc', 'Vitamin D3', 'Ashwagandha'],
    stat: '67%',
    statLabel: 'more daily energy',
    page: 2,
  },
  {
    id: 5,
    label: 'Hair Care',
    name: 'RootForce',
    subtitle: 'Hair Growth Support Oil',
    detail: 'Rosemary Extract clinically proven versus Minoxidil. Saw Palmetto blocks DHT at the root. Precision dropper for scalp application.',
    price: 58,
    badge: 'Clinically Backed',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    image: '/new_assets/products/rootforce/rootforce.png',
    accentBg: '#EDE9FE',
    accentColor: '#4338CA',
    ingredients: ['Rosemary Extract', 'Saw Palmetto', 'Biotin'],
    stat: '80%',
    statLabel: 'thicker hair in 8wk',
    page: 5,
  },
];

export default function ScienceSection({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { addItem } = useCart();
  const { content } = useContent();
  const sc = content.scienceSection;

  return (
    <section className="py-16 sm:py-20 bg-white overflow-hidden">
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
            <EditableText section="scienceSection" field="eyebrow">{sc.eyebrow}</EditableText>
          </motion.p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl text-gray-900"
            >
              <EditableText section="scienceSection" field="heading">{sc.heading}</EditableText>
            </motion.h2>
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
              onClick={() => onNavigate?.('shop')}
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors underline underline-offset-4 hidden sm:block"
            >
              View all products
            </motion.button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer"
              style={{
                boxShadow: hoveredId === item.id ? '0 12px 36px rgba(0,0,0,0.10)' : '0 1px 4px rgba(0,0,0,0.04)',
                transition: 'box-shadow 0.3s ease',
              }}
              onClick={() => onNavigate?.('product', item.page)}
            >
              <div
                className="relative aspect-square flex items-center justify-center p-8 overflow-hidden"
                style={{ backgroundColor: item.accentBg }}
              >
                <span className={`absolute top-3 left-3 text-xs font-medium px-3 py-1 rounded-full ${item.badgeBg}`}>
                  {item.badge}
                </span>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 text-center">
                  <p className="text-xl font-bold text-gray-900 leading-none">{item.stat}</p>
                  <p className="text-[9px] text-gray-500 leading-tight mt-0.5">{item.statLabel}</p>
                </div>
                <EditableImage
                  section="productImages"
                  field={`p${item.id}`}
                  src={getProductImage(content, item.id) || item.image}
                  alt={item.name}
                  className="w-full h-full object-contain transition-transform duration-[450ms] group-hover:scale-[1.07] mix-blend-multiply"
                  wrapperClassName="w-full h-full flex items-center justify-center"
                />
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem({ id: item.id, name: `${item.name} ${item.subtitle}`, price: item.price, image: item.image });
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: hoveredId === item.id ? 1 : 0, y: hoveredId === item.id ? 0 : 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-forest-900 active:scale-90"
                >
                  <ShoppingCart className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="p-5">
                <p className="text-xs text-gray-400 mb-1">{item.label}</p>
                <h3 className="font-medium text-gray-900 mb-0.5 group-hover:text-forest-700 transition-colors">{item.name}</h3>
                <p className="text-xs text-gray-400 mb-3">{item.subtitle}</p>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{item.detail}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="text-[10px] px-2.5 py-1 rounded-full border font-medium"
                      style={{ backgroundColor: `${item.accentColor}08`, color: item.accentColor, borderColor: `${item.accentColor}20` }}
                    >
                      {ing}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-900">${item.price}.00</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onNavigate?.('product', item.page); }}
                    className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    View <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
