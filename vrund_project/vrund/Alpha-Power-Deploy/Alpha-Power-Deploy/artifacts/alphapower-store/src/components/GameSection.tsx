import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

const questions = [
  {
    q: 'What\'s your biggest goal right now?',
    options: [
      { label: '💪 Build muscle & performance', tags: ['ignite', 'core'] },
      { label: '🧔 Grow a fuller beard', tags: ['beardforge', 'rootforce'] },
      { label: '💆 Upgrade my daily grooming', tags: ['darkwoods', 'titanwash'] },
      { label: '🌿 Improve overall wellness', tags: ['core', 'rootforce'] },
    ],
  },
  {
    q: 'How would you describe your current routine?',
    options: [
      { label: '🚫 Basically none — starting fresh', tags: ['core', 'darkwoods'] },
      { label: '⚡ Minimal — just the essentials', tags: ['beardforge', 'ignite'] },
      { label: '🔄 Consistent but looking to upgrade', tags: ['rootforce', 'ignite'] },
      { label: '🏆 Full routine — I want the best', tags: ['rootforce', 'beardforge', 'core'] },
    ],
  },
  {
    q: 'What matters most to you in a product?',
    options: [
      { label: '🔬 Clinically proven ingredients', tags: ['core', 'ignite'] },
      { label: '🌱 Natural & clean formulas', tags: ['beardforge', 'rootforce'] },
      { label: '⚡ Fast visible results', tags: ['ignite', 'midnight'] },
      { label: '💰 Best value for money', tags: ['darkwoods', 'core'] },
    ],
  },
];

const productMap: Record<string, { name: string; price: number; image: string; id: number; desc: string }> = {
  beardforge: { id: 1, name: 'BeardForge Oil', price: 48, image: '/new_assets/products/beardforge/beardforge.png', desc: 'Stimulates follicles for a fuller, denser beard.' },
  core: { id: 2, name: 'CORE Multivitamin', price: 44, image: '/new_assets/products/core/core.png', desc: 'Daily foundation for energy, immunity & hormones.' },
  ignite: { id: 3, name: 'IGNITE Performance', price: 52, image: '/new_assets/products/ignite/ignite.png', desc: 'Clinically dosed pre-workout with zero crash.' },
  midnight: { id: 4, name: 'Midnight Roll-On', price: 36, image: '/new_assets/products/midnight/midnight.png', desc: '24h odour neutralisation for sensitive skin.' },
  rootforce: { id: 5, name: 'RootForce Growth Oil', price: 58, image: '/new_assets/products/rootforce/rootforce.png', desc: 'Targets scalp thinning with clinically proven actives.' },
  darkwoods: { id: 6, name: 'Dark Woods Shower Gel', price: 28, image: '/new_assets/products/darkwoods/darkwoods.png', desc: 'Deep fragrant cleanse with cedarwood & black pepper.' },
  titanwash: { id: 8, name: '3-in-1 TitanWash', price: 72, image: '/new_assets/products/titanwash/titanwash.png', desc: 'Body wash, shampoo & conditioner in one go.' },
};

function getRecommendations(answers: number[]): string[] {
  const score: Record<string, number> = {};
  answers.forEach((answerIdx, qIdx) => {
    const tags = questions[qIdx].options[answerIdx].tags;
    tags.forEach(tag => { score[tag] = (score[tag] ?? 0) + 1; });
  });
  return Object.entries(score).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);
}

export default function GameSection({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [recs, setRecs] = useState<string[]>([]);
  const { content } = useContent();
  const gs = content.gameSection;

  const start = () => { setStep('quiz'); setCurrent(0); setAnswers([]); setSelected(null); };
  const reset = () => { setStep('intro'); setAnswers([]); setSelected(null); setCurrent(0); };

  const pick = (idx: number) => {
    setSelected(idx);
    setTimeout(() => {
      const next = [...answers, idx];
      setAnswers(next);
      setSelected(null);
      if (current + 1 < questions.length) {
        setCurrent(c => c + 1);
      } else {
        setRecs(getRecommendations(next));
        setStep('result');
      }
    }, 400);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[900px] mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] text-gray-400 mb-3">
            <EditableText section="gameSection" field="eyebrow">{gs.eyebrow}</EditableText>
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mb-4">
            <EditableText section="gameSection" field="heading">{gs.heading}</EditableText>{' '}
            <em className="italic"><EditableText section="gameSection" field="headingItalic">{gs.headingItalic}</EditableText></em>
          </h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            <EditableText section="gameSection" field="subtext" multiline>{gs.subtext}</EditableText>
          </p>
        </div>

        <div className="bg-cream rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
          {step === 'intro' && (
            <div className="flex flex-col items-center text-center p-12 sm:p-16">
              <div className="flex -space-x-4 mb-8">
                {['beardforge', 'core', 'ignite', 'rootforce'].map(k => (
                  <div key={k} className="w-16 h-16 rounded-2xl bg-white border-2 border-white shadow-md overflow-hidden flex items-center justify-center p-2">
                    <img src={productMap[k].image} alt="" className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
              <h3 className="font-serif text-3xl text-gray-900 mb-3">Take the 30-second quiz</h3>
              <p className="text-gray-500 text-sm mb-8 max-w-sm">We'll recommend the 2–3 products that fit your lifestyle, goals, and budget. No signup required.</p>
              <button onClick={start} className="inline-flex items-center gap-2 bg-forest-900 text-white font-medium px-8 py-4 rounded-full hover:bg-forest-800 transition-colors text-sm group">
                Find My Stack
                <span className="w-7 h-7 bg-lime rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          )}
          {step === 'quiz' && (
            <div className="p-8 sm:p-12">
              <div className="flex items-center gap-2 mb-8">
                {questions.map((_, i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= current ? 'bg-forest-900' : 'bg-gray-200'}`} />
                ))}
              </div>
              <p className="text-xs text-gray-400 mb-3">Question {current + 1} of {questions.length}</p>
              <h3 className="font-serif text-2xl sm:text-3xl text-gray-900 mb-8">{questions[current].q}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {questions[current].options.map((opt, idx) => (
                  <button key={idx} onClick={() => pick(idx)} className={`text-left p-5 rounded-2xl border-2 transition-all duration-300 font-medium text-sm ${selected === idx ? 'border-lime bg-lime/10 text-forest-900 scale-[1.02]' : 'border-gray-200 bg-white text-gray-700 hover:border-forest-300 hover:bg-white'}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 'result' && (
            <div className="p-8 sm:p-12">
              <div className="text-center mb-10">
                <div className="w-12 h-12 rounded-full bg-lime/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="font-serif text-3xl text-gray-900 mb-2">Your Perfect Stack</h3>
                <p className="text-gray-500 text-sm">Based on your answers, here's what we recommend:</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {recs.filter(k => productMap[k]).map((key, i) => {
                  const p = productMap[key];
                  return (
                    <div key={key} className={`bg-white rounded-2xl border-2 p-5 text-center transition-all ${i === 0 ? 'border-forest-900 shadow-md' : 'border-gray-100'}`}>
                      {i === 0 && <span className="inline-block bg-lime text-white text-[10px] font-bold px-2.5 py-1 rounded-full mb-3">TOP PICK</span>}
                      <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center p-3 mx-auto mb-3">
                        <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                      </div>
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{p.name}</h4>
                      <p className="text-xs text-gray-500 mb-3 leading-snug">{p.desc}</p>
                      <p className="font-semibold text-gray-900 text-sm mb-3">${p.price}.00</p>
                      <button onClick={() => onNavigate?.('product', p.id)} className="w-full bg-forest-900 text-white text-xs font-medium py-2.5 rounded-full hover:bg-forest-800 transition-colors">View Product</button>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button onClick={() => onNavigate?.('shop')} className="inline-flex items-center gap-2 bg-lime text-white font-medium px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity text-sm">
                  Shop All Products <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={reset} className="inline-flex items-center gap-2 border border-gray-200 text-gray-600 font-medium px-6 py-3.5 rounded-full hover:bg-gray-50 transition-colors text-sm">
                  <RotateCcw className="w-4 h-4" /> Retake Quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
