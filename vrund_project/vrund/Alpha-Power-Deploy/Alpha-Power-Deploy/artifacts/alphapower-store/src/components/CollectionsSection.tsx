import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { useProducts } from '../context/ProductContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

const lineFields = ['line1', 'line2', 'line3'] as const;

export default function CollectionsSection({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const { content } = useContent();
  const { products } = useProducts();
  
  const featured = products.find(p => p.id === 5) || products[0];
  const col = content.collections;

  const lines = [
    { value: col.line1, field: lineFields[0], italic: false },
    { value: col.line2, field: lineFields[1], italic: false },
    { value: col.line3, field: lineFields[2], italic: true },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[600px] flex items-center">
        <EditableImage
          section="collections"
          field="bgImage"
          src={col.bgImage}
          alt="Collections"
          className="absolute inset-0 w-full h-full object-cover object-center"
          isAbsolute
        />
        <div className="absolute inset-0 bg-forest-900/75" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 w-full py-20">
          <div className="flex items-center justify-between gap-10">
            <div className="flex-1">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="text-xs tracking-[0.25em] text-white/60 mb-8"
              >
                <EditableText section="collections" field="eyebrow">{col.eyebrow}</EditableText>
              </motion.p>
              <div className="space-y-1 mb-8">
                {lines.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={`font-serif text-5xl sm:text-6xl lg:text-7xl text-white font-light ${line.italic ? 'italic' : ''}`}
                  >
                    <EditableText section="collections" field={line.field}>{line.value}</EditableText>
                  </motion.p>
                ))}
              </div>
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="w-24 h-px bg-white/30 mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="text-sm text-white/60 max-w-sm leading-relaxed mb-8"
              >
                <EditableText section="collections" field="body" multiline>{col.body}</EditableText>
              </motion.p>
              <motion.button
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.5 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate?.('shop')}
                className="inline-flex items-center gap-2 bg-lime text-white font-medium text-sm px-6 py-3.5 rounded-full hover:bg-white hover:text-gray-900 transition-colors duration-300 group"
              >
                Shop Now
                <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center group-hover:bg-forest-900 transition-colors">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block w-72 flex-none"
            >
              <motion.div
                whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}
                transition={{ duration: 0.35 }}
                className="bg-white rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="bg-gray-50 p-8 flex items-center justify-center aspect-square">
                  <img
                    src={featured.image}
                    alt={featured.name}
                    className="w-140 h-40 object-cover object-center rounded-xl"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-gray-900 mb-2">{featured.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">{featured.description}</p>
                  <ul className="space-y-1.5">
                    {featured.benefits.slice(0, 2).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-gray-600">
                        <span className="text-lime mt-0.5">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
