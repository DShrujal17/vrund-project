import { Shield, Leaf, FlaskConical, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

const icons = [Shield, Leaf, FlaskConical, Truck];
const fields = ['item0', 'item1', 'item2', 'item3'] as const;

export default function TrustBar() {
  const { content } = useContent();
  const tb = content.trustBar;
  const items = [tb.item0, tb.item1, tb.item2, tb.item3];

  return (
    <div className="bg-[#FAF8F5] border-b border-gray-100 py-5 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-16">
          {items.map((text, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2.5 group"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ duration: 0.25 }}
                  className="w-8 h-8 rounded-full bg-forest-50 flex items-center justify-center"
                >
                  <Icon className="w-4 h-4 text-forest-700" />
                </motion.div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                  <EditableText section="trustBar" field={fields[i]}>{text}</EditableText>
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
