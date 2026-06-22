import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

export default function Newsletter() {
  const { content } = useContent();
  const nl = content.newsletter;
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className="bg-forest-900 py-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium tracking-[0.3em] text-white/60 mb-4"
          >
            <EditableText section="newsletter" field="eyebrow">{nl.eyebrow}</EditableText>
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl lg:text-5xl text-white mb-4"
          >
            <EditableText section="newsletter" field="heading">{nl.heading}</EditableText>
            <br />
            <em className="italic"><EditableText section="newsletter" field="headingItalic">{nl.headingItalic}</EditableText></em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-white/60 mb-10 leading-relaxed"
          >
            <EditableText section="newsletter" field="description" multiline>{nl.description}</EditableText>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                  className="flex items-center justify-center gap-3 text-lime font-medium"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 500 }}
                    className="w-8 h-8 rounded-full bg-lime/20 flex items-center justify-center"
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                  Thank you for subscribing!
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 px-5 py-3.5 rounded-full text-sm outline-none focus:border-white/50 focus:bg-white/15 transition-all"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 bg-lime text-white font-medium text-sm px-6 py-3.5 rounded-full hover:bg-white hover:text-gray-900 transition-colors duration-300 whitespace-nowrap group"
                  >
                    Subscribe
                    <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center group-hover:bg-forest-900 transition-colors">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
