import { motion } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

const statFields = [
  { valueField: 'stat0_value', descField: 'stat0_desc' },
  { valueField: 'stat1_value', descField: 'stat1_desc' },
  { valueField: 'stat2_value', descField: 'stat2_desc' },
  { valueField: 'stat3_value', descField: 'stat3_desc' },
] as const;

export default function StatsSection() {
  const { content } = useContent();
  const s = content.stats;

  const stats = [
    { value: s.stat0_value, desc: s.stat0_desc },
    { value: s.stat1_value, desc: s.stat1_desc },
    { value: s.stat2_value, desc: s.stat2_desc },
    { value: s.stat3_value, desc: s.stat3_desc },
  ];

  return (
    <section className="bg-forest-50 py-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
              className="bg-white rounded-2xl p-6 sm:p-8 cursor-default"
            >
              <motion.p
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-5xl sm:text-6xl text-gray-900 mb-3"
              >
                <EditableText section="stats" field={statFields[i].valueField}>{stat.value}</EditableText>
              </motion.p>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                <EditableText section="stats" field={statFields[i].descField} multiline>{stat.desc}</EditableText>
              </p>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center text-xs text-gray-400 max-w-lg mx-auto"
        >
          *Based on customer surveys conducted over 12 weeks. Individual results may vary. These statements have not been evaluated by the FDA.
        </motion.p>
      </div>
    </section>
  );
}
