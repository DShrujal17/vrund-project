import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { useContent, getProductImage } from '../context/ContentContext';
import { useProducts } from '../context/ProductContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';
import EditableProductImage from './EditableProductImage';

const productIds = [1, 2, 5];

const itemFields = [
  { quoteField: 'item0_quote', nameField: 'item0_name', photoField: 'item0_photo', avatarField: 'item0_avatar' },
  { quoteField: 'item1_quote', nameField: 'item1_name', photoField: 'item1_photo', avatarField: 'item1_avatar' },
  { quoteField: 'item2_quote', nameField: 'item2_name', photoField: 'item2_photo', avatarField: 'item2_avatar' },
] as const;

export default function Testimonials({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  
  const quoteRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const { content } = useContent();
  const { products } = useProducts();
  const t = content.testimonials;

  const items = [
    { quote: t.item0_quote, name: t.item0_name, avatar: t.item0_avatar, photo: t.item0_photo, productId: productIds[0] },
    { quote: t.item1_quote, name: t.item1_name, avatar: t.item1_avatar, photo: t.item1_photo, productId: productIds[1] },
    { quote: t.item2_quote, name: t.item2_name, avatar: t.item2_avatar, photo: t.item2_photo, productId: productIds[2] },
  ];

  const item = items[idx];
  const product = products.find((p) => p.id === item.productId) ?? products[0];

  useEffect(() => {
    const startX = direction === 'next' ? 60 : -60;
    if (quoteRef.current) {
      gsap.fromTo(quoteRef.current,
        { opacity: 0, x: startX },
        { opacity: 1, x: 0, duration: 0.65, ease: 'power3.out' }
      );
    }
    if (imageRef.current) {
      gsap.fromTo(imageRef.current,
        { opacity: 0.4, x: direction === 'next' ? 30 : -30 },
        { opacity: 1, x: 0, duration: 0.65, ease: 'power3.out' }
      );
    }
  }, [idx]);

  return (
    <section className="overflow-hidden border-b border-white/10">
      <div className="flex flex-col lg:flex-row min-h-[520px]">
        <div className="relative lg:w-1/2 min-h-[320px] lg:min-h-0 bg-gray-100 overflow-hidden">
          <div ref={imageRef} className="absolute inset-0 w-full h-full">
            <EditableImage
              key={idx}
              section="testimonials"
              field={itemFields[idx].photoField}
              src={item.photo}
              alt={item.name}
              className="absolute inset-0 w-full h-full object-cover object-center"
              isAbsolute
            />
          </div>
          <div className="absolute bottom-6 left-6 bg-white rounded-2xl p-3 flex items-center gap-3 shadow-lg max-w-[260px] z-10">
            <div className="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden flex-none">
              <EditableProductImage
                productId={product.id}
                field="image"
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center animate-fadeIn"
                wrapperClassName="w-full h-full"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 truncate">{product.name}</p>
              <p className="text-xs text-gray-500">${product.price}.00</p>
            </div>
            <button onClick={() => onNavigate?.('product', product.id)} className="bg-lime text-white text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap hover:opacity-90">Shop</button>
          </div>
        </div>

        <div className="lg:w-1/2 bg-forest-900 flex flex-col justify-between p-10 lg:p-16 relative">
          <div ref={quoteRef} className="will-change-transform">
            <p className="text-xs tracking-[0.25em] text-white/50 mb-8">
              <EditableText section="testimonials" field="eyebrow">{t.eyebrow}</EditableText>
            </p>
            <blockquote className="font-serif text-3xl lg:text-4xl text-white leading-snug mb-10">
              <EditableText section="testimonials" field={itemFields[idx].quoteField} multiline>{item.quote}</EditableText>
            </blockquote>
            <div className="flex items-center gap-3">
              <EditableImage
                section="testimonials"
                field={itemFields[idx].avatarField}
                src={item.avatar}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover"
                wrapperClassName="flex-none"
              />
              <div>
                <p className="text-sm font-medium text-white">
                  <EditableText section="testimonials" field={itemFields[idx].nameField}>{item.name}</EditableText>
                </p>
                <p className="text-xs text-white/50 flex items-center gap-1 mt-0.5">
                  <CheckCircle className="w-3 h-3" /> Verified Customer
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-10">
            <span className="text-sm text-white/50 w-12">{idx + 1} / {items.length}</span>
            <div className="flex-1 h-px bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white/60 transition-all duration-500" style={{ width: `${((idx + 1) / items.length) * 100}%` }} />
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  setDirection('prev');
                  setIdx((i) => (i - 1 + items.length) % items.length);
                }} 
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-white/60 hover:text-white transition-colors active:scale-90"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  setDirection('next');
                  setIdx((i) => (i + 1) % items.length);
                }} 
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-white/60 hover:text-white transition-colors active:scale-90"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
