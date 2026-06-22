import { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useEditMode } from '../context/EditModeContext';
import { useProducts } from '../context/ProductContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

export default function BeforeAfterSection({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const { products } = useProducts();
  const showcased = products.slice(0, 4);
  const [split, setSplit] = useState(50);
  const [active, setActive] = useState(0);
  const dragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { content } = useContent();
  const { isEditMode } = useEditMode();
  const ba = content.beforeAfter;

  const beforeImg = ba.beforeImage || '/before_hair.png';
  const afterImg = ba.afterImage || '/after_hair.png';

  const updateSplit = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const { left, width } = el.getBoundingClientRect();
    const pct = Math.min(95, Math.max(5, ((clientX - left) / width) * 100));
    setSplit(pct);
  }, []);

  const product = showcased[active];

  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-[55%] flex-none">
            <div
              ref={containerRef}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] cursor-col-resize select-none"
              onMouseDown={(e) => {
                const target = e.target as HTMLElement;
                const isHandle = target.closest('.slider-handle') || target.closest('.slider-line');
                if (isEditMode && !isHandle) return;
                dragging.current = true;
                updateSplit(e.clientX);
              }}
              onMouseMove={(e) => { if (dragging.current) updateSplit(e.clientX); }}
              onMouseUp={() => { dragging.current = false; }}
              onMouseLeave={() => { dragging.current = false; }}
              onTouchStart={(e) => {
                const target = e.target as HTMLElement;
                const isHandle = target.closest('.slider-handle') || target.closest('.slider-line');
                if (isEditMode && !isHandle) return;
                dragging.current = true;
                updateSplit(e.touches[0].clientX);
              }}
              onTouchMove={(e) => { if (dragging.current) updateSplit(e.touches[0].clientX); }}
              onTouchEnd={() => { dragging.current = false; }}
            >
              <EditableImage
                section="beforeAfter"
                field="afterImage"
                src={afterImg}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover"
                wrapperClassName="absolute inset-0"
                wrapperStyle={{ position: 'absolute', inset: 0 }}
              />
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
                <EditableImage
                  section="beforeAfter"
                  field="beforeImage"
                  src={beforeImg}
                  alt="Before"
                  className="absolute inset-0 w-full h-full object-cover"
                  wrapperClassName="absolute inset-0"
                  wrapperStyle={{ position: 'absolute', inset: 0 }}
                />
              </div>
              <div className="slider-line absolute top-0 bottom-0 w-px bg-white/80" style={{ left: `${split}%` }} />
              <div className="slider-handle absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg gap-0.5 z-10" style={{ left: `${split}%` }}>
                <ChevronLeft className="w-3.5 h-3.5 text-gray-700" />
                <ChevronRight className="w-3.5 h-3.5 text-gray-700" />
              </div>
              <span className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full z-10">
                <EditableText section="beforeAfter" field="beforeLabel">{ba.beforeLabel || 'Before'}</EditableText>
              </span>
              <span className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full z-10">
                <EditableText section="beforeAfter" field="afterLabel">{ba.afterLabel || '3 Month'}</EditableText>
              </span>
            </div>
          </div>

          <div className="flex-1">
            <p className="text-xs tracking-[0.25em] text-gray-500 mb-3 font-medium">
              <EditableText section="beforeAfter" field="eyebrow">{ba.eyebrow}</EditableText>
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mb-8 leading-tight">
              <EditableText section="beforeAfter" field="heading" multiline>{ba.heading}</EditableText>
            </h2>
            <div className="flex gap-3 mb-8">
              {showcased.map((p, i) => (
                <button key={p.id} onClick={() => setActive(i)} className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all ${i === active ? 'border-gray-900 scale-110' : 'border-gray-200 hover:border-gray-400'}`}>
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <h3 className="font-serif text-2xl text-gray-900 mb-4">{product.name}</h3>
            <ul className="space-y-2 mb-8">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-lime font-bold mt-0.5">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <button onClick={() => onNavigate?.('product', product.id)} className="inline-flex items-center gap-2 bg-lime text-white font-medium text-sm px-6 py-3.5 rounded-full hover:bg-white hover:text-gray-900 border border-transparent hover:border-gray-200 transition-colors duration-300 group">
              Shop Now
              <span className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center group-hover:bg-forest-900 transition-colors">
                <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
