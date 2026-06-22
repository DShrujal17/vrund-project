import { motion } from 'framer-motion';

const categories = [
  {
    label: 'Hair & Beard Care',
    image: '/new_assets/products/beardforge/beardforge.png',
    bg: '#FEF3C7',
    filter: 'Hair Care',
  },
  {
    label: 'Grooming',
    image: '/new_assets/products/darkwoods/darkwoods.png',
    bg: '#E0F2FE',
    filter: 'Grooming',
  },
  {
    label: 'Vitamins & Supplements',
    image: '/new_assets/products/core/core.png',
    bg: '#DBEAFE',
    filter: 'Vitamin',
  },
  {
    label: 'Personal Care',
    image: '/new_assets/products/midnight/midnight.png',
    bg: '#FCE7F3',
    filter: 'Personal Care',
  },
  {
    label: 'Performance',
    image: '/new_assets/products/ignite/ignite.png',
    bg: '#D1FAE5',
    filter: 'Supplement',
  },
  {
    label: 'All Products',
    image: '/new_assets/products/titanwash/titanwash.png',
    bg: '#F3F4F6',
    filter: 'all',
  },
];

export default function CategoryNav({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  return (
    <section className="bg-[#FAF8F5] border-b border-gray-100 py-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-start justify-start sm:justify-center gap-4 sm:gap-6 lg:gap-10 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate?.('shop')}
              className="flex flex-col items-center gap-2.5 flex-none group cursor-pointer"
            >
              {/* Circle */}
              <div
                className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full overflow-hidden flex items-center justify-center p-2 transition-shadow duration-300 group-hover:shadow-md relative"
                style={{ backgroundColor: cat.bg }}
              >
                {cat.filter === 'all' ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Bottle 1: CORE (left, tilted/offset) */}
                    <img
                      src="/new_assets/products/core/core.png"
                      alt=""
                      className="w-10 h-10 object-contain absolute left-0 bottom-1.5 z-10 mix-blend-multiply transform -rotate-12"
                    />
                    {/* Bottle 2: BeardForge (center, main) */}
                    <img
                      src="/new_assets/products/beardforge/beardforge.png"
                      alt=""
                      className="w-11 h-11 object-contain z-20 mix-blend-multiply absolute"
                    />
                    {/* Bottle 3: IGNITE (right, tilted/offset) */}
                    <img
                      src="/new_assets/products/ignite/ignite.png"
                      alt=""
                      className="w-10 h-10 object-contain absolute right-0 bottom-1.5 z-10 mix-blend-multiply transform rotate-12"
                    />
                  </div>
                ) : (
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                )}
              </div>
              {/* Label */}
              <span className="text-[11px] sm:text-xs font-medium text-gray-600 group-hover:text-gray-900 transition-colors text-center leading-tight max-w-[80px]">
                {cat.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
