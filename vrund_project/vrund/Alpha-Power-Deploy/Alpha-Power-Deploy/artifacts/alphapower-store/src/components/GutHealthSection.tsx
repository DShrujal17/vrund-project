import { Brain, Zap, Shield, Heart, Wind, Leaf, Scissors, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

const benefits = [
  { LucideIcon: Scissors, label: 'Beard & Hair', desc: 'Thicker growth, more density' },
  { LucideIcon: Brain, label: 'Brain Health', desc: 'Clarity and cognitive function' },
  { LucideIcon: Zap, label: 'Energy & Body', desc: 'Sustained vitality all day' },
  { LucideIcon: Shield, label: 'Immunity', desc: 'Fortify your natural defenses' },
  { LucideIcon: Heart, label: 'Heart Health', desc: 'Cardiovascular wellness' },
  { LucideIcon: Wind, label: 'Stress Relief', desc: 'Calm the nervous system' },
  { LucideIcon: Leaf, label: 'Skin & Grooming', desc: 'Look and feel your best' },
  { LucideIcon: Droplets, label: 'Hydration', desc: 'Deep, lasting moisture' },
];

export default function GutHealthSection() {
  const { content } = useContent();

  return (
    <section className="py-20 bg-[#FAF8F5] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl lg:text-5xl text-gray-900"
          >
            <EditableText section="gutHealth" field="heading">{content.gutHealth.heading}</EditableText>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center text-center group cursor-default"
            >
              <motion.div
                whileHover={{ scale: 1.12, rotate: 5 }}
                transition={{ duration: 0.28 }}
                className="w-20 h-20 rounded-full bg-forest-50 flex items-center justify-center mb-4 group-hover:bg-forest-100 transition-colors duration-300"
              >
                <benefit.LucideIcon className="w-7 h-7 text-forest-700 stroke-[1.5]" />
              </motion.div>
              <h3 className="font-medium text-gray-900 text-sm mb-1">{benefit.label}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
