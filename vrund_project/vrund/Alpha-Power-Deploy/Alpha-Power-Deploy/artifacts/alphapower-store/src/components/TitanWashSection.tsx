import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useContent, getProductImage } from '../context/ContentContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

const gels = [
  {
    id: 6,
    name: 'Dark Woods',
    fullName: 'TitanWash Dark Woods',
    category: 'Grooming',
    tagline: 'Cedarwood · Black Pepper · Vetiver',
    claim: 'A deep, masculine fragrance that lasts beyond the shower.',
    price: 28,
    badge: null,
    accentColor: '#92400E',
    accentBg: '#FEF3C7',
    image: '/new_assets/products/darkwoods/darkwoods.png',
    tag: 'Warm & Earthy',
  },
  {
    id: 7,
    name: 'Ice Storm',
    fullName: 'TitanWash Ice Storm',
    category: 'Grooming',
    tagline: 'Arctic Mint · Ocean Breeze · Eucalyptus',
    claim: 'Instant cooling invigoration. Perfect for the morning or post-workout.',
    price: 28,
    badge: null,
    accentColor: '#0369A1',
    accentBg: '#E0F2FE',
    image: '/new_assets/products/icestrom/icestrom.png',
    tag: 'Cool & Crisp',
  },
  {
    id: 19,
    name: 'OceanSteel',
    fullName: 'OceanSteel Shower Gel',
    category: 'Grooming',
    tagline: 'Sea Minerals · Aquatic Salt · Aloe',
    claim: 'Deep mineral cleanse with a bold aquatic finish.',
    price: 28,
    badge: 'New',
    accentColor: '#3730A3',
    accentBg: '#EDE9FE',
    image: '/new_assets/products/oceansteel/oceansteel.png',
    tag: 'Bold & Aquatic',
  },
];

export default function TitanWashSection({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const { addItem } = useCart();
  const { content } = useContent();
  const tw = content.titanWash;

  return (
    <section className="relative py-16 sm:py-20 bg-cream overflow-hidden">
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Text Details */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs font-bold tracking-[0.25em] text-forest-800 uppercase mb-3"
            >
              <EditableText section="titanWash" field="eyebrow">{tw.eyebrow}</EditableText>
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl text-gray-900 leading-tight mb-6"
            >
              <EditableText section="titanWash" field="heading">{tw.heading}</EditableText>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-gray-600 text-base leading-relaxed mb-8"
            >
              <EditableText section="titanWash" field="subheading">{tw.subheading}</EditableText>
            </motion.p>

            {/* Premium details list */}
            <div className="space-y-4 mb-8">
              {[
                { title: 'All-Day Scent Release', desc: 'Micro-encapsulated fragrance notes activate with body heat.' },
                { title: 'Skin Barrier Protection', desc: 'Infused with hydrating lipids that prevent dryness.' },
                { title: 'Zero Fillers', desc: 'No SLS, no parabens, no synthetic dyes.' },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
                  className="flex gap-3"
                >
                  <span className="flex-none w-5 h-5 rounded-full bg-forest-100 flex items-center justify-center text-forest-700 text-xs font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
                    <p className="text-xs text-gray-500 leading-normal">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <button
                onClick={() => onNavigate?.('shop')}
                className="inline-flex items-center gap-2 bg-gray-900 text-white font-medium text-sm px-6 py-3 rounded-full hover:bg-forest-900 transition-colors shadow-sm"
              >
                Shop the Collection
              </button>
            </motion.div>
          </div>

          {/* Right Column - Resized Showcase Image & 3 Small Cards Below */}
          <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm flex items-center justify-center aspect-[16/9]"
            >
              <img
                src="/new_assets/products/titanwash/3 titan wash in 1.png"
                alt="TitanWash Collection Showcase"
                className="w-full h-full object-cover rounded-3xl"
              />
            </motion.div>

            {/* 3 Small Product Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {gels.map((gel, i) => (
                <motion.div
                  key={gel.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className="group bg-white rounded-2xl border border-gray-100 p-2.5 sm:p-4 flex flex-col justify-between cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
                  onClick={() => onNavigate?.('product', gel.id)}
                >
                  <div>
                    {/* Thumbnail */}
                    <div
                      className="relative aspect-square rounded-xl flex items-center justify-center p-2 mb-3"
                      style={{ backgroundColor: gel.accentBg }}
                    >
                      {gel.badge && (
                        <span className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 text-[8px] font-semibold text-white rounded-full bg-lime">
                          {gel.badge}
                        </span>
                      )}
                      <EditableImage
                        section="productImages"
                        field={`p${gel.id}`}
                        src={getProductImage(content, gel.id) || gel.image}
                        alt={gel.name}
                        className="w-full h-full object-contain mix-blend-multiply transition-transform duration-[400ms] group-hover:scale-105"
                        wrapperClassName="w-full h-full flex items-center justify-center"
                      />
                    </div>

                    {/* Short Details */}
                    <span
                      className="inline-block text-[8px] font-bold px-1.5 py-0.5 rounded-full mb-1"
                      style={{ backgroundColor: `${gel.accentColor}12`, color: gel.accentColor }}
                    >
                      {gel.tag}
                    </span>
                    <h3 className="font-serif text-sm sm:text-base text-gray-900 group-hover:text-forest-700 transition-colors truncate mb-0.5">
                      {gel.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 truncate mb-3">{gel.tagline}</p>
                  </div>

                  {/* Price & Action */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-50 mt-auto">
                    <span className="text-xs sm:text-sm font-bold text-gray-900">${gel.price}.00</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addItem({ id: gel.id, name: gel.fullName, price: gel.price, image: gel.image });
                      }}
                      className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-forest-900 transition-colors active:scale-90"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
