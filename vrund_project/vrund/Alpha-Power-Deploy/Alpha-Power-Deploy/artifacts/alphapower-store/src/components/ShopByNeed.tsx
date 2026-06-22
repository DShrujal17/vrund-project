import { useEffect, useRef } from 'react';
import { ArrowRight, Zap, ShoppingBag, Heart } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

const icons = [Zap, ShoppingBag, Heart];
const bgs = ['#0B1120', '#0e1b35', '#112044'];
const cardFields = [
  { titleField: 'card0_title', descField: 'card0_desc', imgField: 'card0_image' },
  { titleField: 'card1_title', descField: 'card1_desc', imgField: 'card1_image' },
  { titleField: 'card2_title', descField: 'card2_desc', imgField: 'card2_image' },
] as const;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function ShopByNeed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const peek1Ref = useRef<HTMLDivElement>(null);
  const peek2Ref = useRef<HTMLDivElement>(null);
  const { content } = useContent();
  const sbn = content.shopByNeed;

  const cards = [
    { title: sbn.card0_title, desc: sbn.card0_desc, image: sbn.card0_image },
    { title: sbn.card1_title, desc: sbn.card1_desc, image: sbn.card1_image },
    { title: sbn.card2_title, desc: sbn.card2_desc, image: sbn.card2_image },
  ];

  useEffect(() => {
    const onScroll = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollable = container.offsetHeight - window.innerHeight;
      const raw = Math.max(0, Math.min(scrollable, -rect.top));
      const progress = scrollable > 0 ? raw / scrollable : 0;

      // Phase 1 (0.0 to 0.4): Card 2 enters, Card 1 scales down.
      // Phase 2 (0.4 to 0.8): Card 3 enters, Card 2 scales down.
      // Phase 3 (0.8 to 1.0): Hold Card 3 static before unpinning.

      const c1 = cardRefs.current[0];
      if (c1) {
        const progress1 = Math.min(1, progress / 0.4);
        const s = 1 - easeInOutCubic(progress1) * 0.05;
        c1.style.transform = `scale(${s})`;
        c1.style.borderRadius = `${16 + easeInOutCubic(progress1) * 4}px`;
      }

      const c2 = cardRefs.current[1];
      if (c2) {
        const t2_in = easeInOutCubic(Math.min(1, Math.max(0, progress / 0.4)));
        const t2_scale = easeInOutCubic(Math.min(1, Math.max(0, (progress - 0.4) / 0.4)));
        const scale = 1 - t2_scale * 0.05;
        c2.style.transform = `translateY(${(1 - t2_in) * 105}%) scale(${scale})`;
        c2.style.borderRadius = `${16 + t2_scale * 4}px`;
      }

      const c3 = cardRefs.current[2];
      if (c3) {
        const t3_in = easeInOutCubic(Math.min(1, Math.max(0, (progress - 0.4) / 0.4)));
        c3.style.transform = `translateY(${(1 - t3_in) * 105}%)`;
      }

      if (peek1Ref.current && peek2Ref.current) {
        const fade = Math.min(1, progress / 0.05);
        peek1Ref.current.style.opacity = String(0.5 + fade * 0.2);
        peek2Ref.current.style.opacity = String(0.3 + fade * 0.15);
      }
    };
    window.addEventListener('scroll', onScroll, true);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll, true);
  }, []);

  return (
    <section style={{ backgroundColor: '#FAF8F5' }}>
      <div ref={containerRef} style={{ height: '300vh' }}>
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center" style={{ backgroundColor: '#FAF8F5' }}>
          <p className="text-xs font-medium tracking-[0.3em] text-gray-400 mb-6 z-10 relative">
            <EditableText section="shopByNeed" field="eyebrow">{sbn.eyebrow}</EditableText>
          </p>
          <div className="relative w-full" style={{ maxWidth: 820, height: 'min(560px, 72vh)', margin: '0 auto', paddingLeft: 24, paddingRight: 24 }}>
            <div ref={peek2Ref} className="absolute inset-x-6" style={{ bottom: -20, height: '100%', borderRadius: 20, backgroundColor: '#0e1b35', transform: 'scale(0.91) translateY(10px)', transformOrigin: 'bottom center', opacity: 0.3, zIndex: 0, boxShadow: '0 8px 40px rgba(0,0,0,0.18)' }} />
            <div ref={peek1Ref} className="absolute inset-x-6" style={{ bottom: -10, height: '100%', borderRadius: 20, backgroundColor: '#0B1A30', transform: 'scale(0.955) translateY(5px)', transformOrigin: 'bottom center', opacity: 0.5, zIndex: 1, boxShadow: '0 8px 40px rgba(0,0,0,0.22)' }} />
            <div className="absolute inset-x-6 overflow-hidden" style={{ height: '100%', borderRadius: 20, zIndex: 2, boxShadow: '0 16px 60px rgba(0,0,0,0.28)' }}>
              {cards.map((card, idx) => {
                const Icon = icons[idx];
                return (
                  <div
                    key={idx}
                    ref={(el) => { cardRefs.current[idx] = el; }}
                    className="absolute inset-0 flex flex-col"
                    style={{ backgroundColor: bgs[idx], zIndex: idx + 1, transform: idx === 0 ? 'translateY(0) scale(1)' : 'translateY(105%) scale(1)', willChange: 'transform', borderRadius: 20, overflow: 'hidden' }}
                  >
                    <div className="absolute top-5 right-6 flex items-center gap-1.5 z-10">
                      {cards.map((_, i) => (
                        <span key={i} className="block rounded-full transition-all duration-300" style={{ width: i === idx ? 20 : 6, height: 6, backgroundColor: i === idx ? '#2563EB' : 'rgba(255,255,255,0.25)' }} />
                      ))}
                    </div>
                    <div className="flex-1 flex items-center justify-center px-8 lg:px-12">
                      <div className="w-full flex flex-col lg:flex-row items-center gap-8 lg:gap-14">
                        <div className="flex-1 lg:max-w-[380px]">
                          <div className="flex items-start gap-4">
                            <div className="flex-none w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mt-1" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                              <Icon className="w-4 h-4 text-white stroke-[1.5]" />
                            </div>
                            <div>
                              <h3 className="font-serif text-3xl lg:text-4xl text-white mb-3 leading-tight">
                                <EditableText section="shopByNeed" field={cardFields[idx].titleField}>{card.title}</EditableText>
                              </h3>
                              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                                <EditableText section="shopByNeed" field={cardFields[idx].descField} multiline>{card.desc}</EditableText>
                              </p>
                              <a href="#" className="inline-flex items-center gap-2 mt-5 font-medium text-sm px-5 py-2.5 rounded-full transition-colors duration-300 hover:opacity-90" style={{ backgroundColor: '#2563EB', color: '#ffffff' }}>
                                Shop Now
                                <span className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#0B1120' }}>
                                  <ArrowRight className="w-2.5 h-2.5 text-white" />
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="flex-none flex items-center justify-center" style={{ width: 'min(260px, 38%)' }}>
                          <div className="rounded-xl bg-white flex items-center justify-center overflow-hidden" style={{ width: '100%', aspectRatio: '3/4', padding: '20px', boxShadow: '0 4px 24px rgba(0,0,0,0.13)' }}>
                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <EditableImage section="shopByNeed" field={cardFields[idx].imgField} src={card.image} alt={card.title} className="mix-blend-multiply" style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto', objectFit: 'contain', display: 'block' }} loading={idx === 0 ? 'eager' : 'lazy'} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
