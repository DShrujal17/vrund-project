import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContent } from '../context/ContentContext';
import { useEditMode } from '../context/EditModeContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

export default function HeroSlider({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { content, updateSection, saveContent } = useContent();
  const { isEditMode } = useEditMode();
  const h = content.hero;

  const slides = [
    { label: h.slide0_label, headline: h.slide0_headline, headlineItalic: h.slide0_italic, cta: h.slide0_cta, idx: 0 },
    { label: h.slide1_label, headline: h.slide1_headline, headlineItalic: h.slide1_italic, cta: h.slide1_cta, idx: 1 },
    { label: h.slide2_label, headline: h.slide2_headline, headlineItalic: h.slide2_italic, cta: h.slide2_cta, idx: 2 },
  ];

  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [imgEditOpen, setImgEditOpen] = useState(false);
  const [imgUrlDraft, setImgUrlDraft] = useState('');

  const goTo = useCallback(
    (index: number) => {
      if (animating) return;
      setAnimating(true);
      setCurrent(index);
      setTimeout(() => setAnimating(false), 700);
    },
    [animating]
  );

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, goTo, slides.length]);

  const slide = slides[current];
  const desktopSrc = h.desktopImage || '/new_assets/hero/hero_pc.png';
  const mobileSrc = h.mobileImage || '/new_assets/hero/hero_mobile.png';

  const handleImgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateSection('hero', { desktopImage: ev.target?.result as string, mobileImage: ev.target?.result as string });
      saveContent();
      setImgEditOpen(false);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const saveImgUrl = () => {
    updateSection('hero', { desktopImage: imgUrlDraft, mobileImage: imgUrlDraft });
    saveContent();
    setImgEditOpen(false);
  };

  return (
    <section className="relative w-full overflow-hidden bg-black" style={{ height: '100svh', minHeight: '560px' }}>
      {/* Background image */}
      <picture>
        <source media="(max-width: 768px)" srcSet={mobileSrc} />
        <img
          src={desktopSrc}
          alt="AlphaPower Hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Edit mode: change background button */}
      {isEditMode && (
        <div className="absolute top-4 right-4 z-50">
          <button
            onClick={() => { setImgUrlDraft(desktopSrc); setImgEditOpen(true); }}
            className="flex items-center gap-1.5 bg-blue-500 text-white text-xs font-semibold px-3 py-2 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
          >
            <Camera className="w-3.5 h-3.5" /> Change Background
          </button>
          {imgEditOpen && (
            <div className="absolute top-10 right-0 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-72 z-50">
              <p className="text-xs font-semibold text-gray-500 mb-2">Hero Background Image</p>
              <div className="rounded-xl overflow-hidden mb-3 bg-gray-100" style={{ aspectRatio: '16/7' }}>
                <img src={desktopSrc} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-2">
                <label className="flex items-center justify-center gap-1.5 bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-blue-600 transition-colors cursor-pointer">
                  <Camera className="w-3.5 h-3.5" /> Upload File
                  <input type="file" accept="image/*" className="hidden" onChange={handleImgUpload} />
                </label>
                <input
                  type="text"
                  value={imgUrlDraft}
                  onChange={(e) => setImgUrlDraft(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') saveImgUrl(); if (e.key === 'Escape') setImgEditOpen(false); }}
                  placeholder="https://... or /path/to/image.png"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-900 outline-none focus:border-blue-400 bg-gray-50"
                />
                <div className="flex gap-2">
                  <button onClick={saveImgUrl} className="flex-1 bg-gray-900 text-white text-xs font-semibold py-2 rounded-xl hover:bg-gray-700 transition-colors">Apply URL</button>
                  <button onClick={() => setImgEditOpen(false)} className="px-3 py-2 text-xs text-gray-500 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center pt-28 sm:pt-[106px] pb-12 px-6 sm:pl-10 lg:pl-12 max-w-[1400px] mx-auto w-full -translate-y-16 sm:translate-y-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="flex flex-col items-center sm:items-start text-center sm:text-left max-w-xl sm:max-w-lg lg:max-w-2xl mx-auto sm:mx-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-semibold tracking-[0.3em] text-white/60 mb-3 sm:mb-4 uppercase">
              <EditableText section="hero" field={`slide${slide.idx}_label`}>{slide.label}</EditableText>
            </p>
            <h1 className="font-serif text-[42px] leading-tight xs:text-5xl sm:text-7xl lg:text-8xl text-white font-light mb-2">
              <EditableText section="hero" field={`slide${slide.idx}_headline`}>{slide.headline}</EditableText>
            </h1>
            <h1 className="font-serif text-[42px] leading-tight xs:text-5xl sm:text-7xl lg:text-8xl text-white/70 font-light italic mb-6 sm:mb-8">
              <EditableText section="hero" field={`slide${slide.idx}_italic`}>{slide.headlineItalic}</EditableText>
            </h1>
            <button
              onClick={() => !isEditMode && onNavigate?.('shop')}
              className="inline-flex items-center gap-3 bg-white text-gray-900 font-medium px-7 py-3.5 rounded-full text-sm hover:bg-cream active:scale-[0.97] transition-all"
            >
              <EditableText section="hero" field={`slide${slide.idx}_cta`}>{slide.cta}</EditableText>
              <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center">
                <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 right-6 sm:right-16 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-0.5 rounded-full transition-all duration-500 ${i === current ? 'w-8 bg-white' : 'w-4 bg-white/30'}`}
          />
        ))}
        <button onClick={prev} className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/15 transition-colors">
          <ChevronLeft className="w-4 h-4 text-white" />
        </button>
        <button onClick={next} className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/15 transition-colors">
          <ChevronRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </section>
  );
}
