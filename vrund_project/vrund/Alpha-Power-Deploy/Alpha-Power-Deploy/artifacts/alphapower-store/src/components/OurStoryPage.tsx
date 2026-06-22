import Footer from './Footer';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';

const milestones = [
  { year: '2018', title: 'The Beginning', desc: 'AlphaPower was founded in a small London lab by two biochemists frustrated with the lack of honest, science-backed grooming products for men.' },
  { year: '2019', title: 'First Product', desc: 'BeardForge launched to a waiting list of 4,000 men. Within 60 days it sold out twice and earned a 4.9-star rating.' },
  { year: '2021', title: 'Global Expansion', desc: 'We expanded to the US, Canada and Australia. The CORE multivitamin became our second major launch — our first foray into internal wellness.' },
  { year: '2023', title: 'Science Partnership', desc: 'AlphaPower partnered with two independent research labs to clinical-test every new formula before it ever reaches the shelf.' },
  { year: '2025', title: 'Full Ecosystem', desc: "Today AlphaPower offers 20+ products spanning grooming, hair, performance and personal care — each one formulated with the same obsession that started it all." },
];

const values = [
  { icon: '🔬', title: 'Science First', desc: 'Every ingredient is chosen for evidence, not trend. We review peer-reviewed research before a formula is even drafted.' },
  { icon: '🌱', title: 'Clean Formulation', desc: 'No fillers, no unnecessary additives. Our products contain what they say and nothing more.' },
  { icon: '💬', title: 'Radical Transparency', desc: 'Full ingredient lists, full doses, full honesty. We publish our testing results because we have nothing to hide.' },
  { icon: '🤝', title: 'Built for Men', desc: "Men's wellness is underserved. AlphaPower exists specifically to close that gap with products that actually work." },
];

export default function OurStoryPage({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { content } = useContent();
  const sp = content.storyPage;

  const milestones = [
    { year: sp.m0_year, title: sp.m0_title, desc: sp.m0_desc, key: 'm0' },
    { year: sp.m1_year, title: sp.m1_title, desc: sp.m1_desc, key: 'm1' },
    { year: sp.m2_year, title: sp.m2_title, desc: sp.m2_desc, key: 'm2' },
    { year: sp.m3_year, title: sp.m3_title, desc: sp.m3_desc, key: 'm3' },
    { year: sp.m4_year, title: sp.m4_title, desc: sp.m4_desc, key: 'm4' },
  ];

  const storyValues = [
    { icon: '🔬', title: sp.v0_title, desc: sp.v0_desc, key: 'v0' },
    { icon: '🌱', title: sp.v1_title, desc: sp.v1_desc, key: 'v1' },
    { icon: '💬', title: sp.v2_title, desc: sp.v2_desc, key: 'v2' },
    { icon: '🤝', title: sp.v3_title, desc: sp.v3_desc, key: 'v3' },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <div className="relative overflow-hidden bg-forest-900 pt-[202px] pb-24 px-6">
        <img
          src="/new_assets/hero/hero_pc.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] text-white/50 mb-5">
            <EditableText section="storyPage" field="heroEyebrow">{sp.heroEyebrow}</EditableText>
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
            <EditableText section="storyPage" field="heroHeadline">{sp.heroHeadline}</EditableText><br />
            <em className="italic"><EditableText section="storyPage" field="heroHeadlineItalic">{sp.heroHeadlineItalic}</EditableText></em>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-xl mx-auto">
            <EditableText section="storyPage" field="heroSub" multiline>{sp.heroSub}</EditableText>
          </p>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <div className="flex-1">
            <p className="text-xs tracking-[0.25em] text-gray-400 mb-4">
              <EditableText section="storyPage" field="whoEyebrow">{sp.whoEyebrow}</EditableText>
            </p>
            <h2 className="font-serif text-4xl text-gray-900 mb-6 leading-snug">
              <EditableText section="storyPage" field="whoHeading">{sp.whoHeading}</EditableText>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              <EditableText section="storyPage" field="whoBody1" multiline>{sp.whoBody1}</EditableText>
            </p>
            <p className="text-gray-600 leading-relaxed">
              <EditableText section="storyPage" field="whoBody2" multiline>{sp.whoBody2}</EditableText>
            </p>
          </div>
          <div className="flex-1 lg:max-w-[460px] w-full">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-gray-100">
              <EditableImage section="storyPage" field="whoImage" src={sp.whoImage} alt="Our Team" className="w-full h-full object-contain p-8 mix-blend-multiply" wrapperClassName="w-full h-full" />
            </div>
          </div>
        </div>

        <div className="mb-24">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.25em] text-gray-400 mb-3">
              <EditableText section="storyPage" field="journeyEyebrow">{sp.journeyEyebrow}</EditableText>
            </p>
            <h2 className="font-serif text-4xl text-gray-900">
              <EditableText section="storyPage" field="journeyHeading">{sp.journeyHeading}</EditableText>
            </h2>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute left-[110px] top-0 bottom-0 w-px bg-gray-200" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-8 items-start">
                  <div className="w-20 flex-none text-right hidden lg:block">
                    <span className="font-serif text-2xl text-forest-900 font-light">
                      <EditableText section="storyPage" field={`${m.key}_year`}>{m.year}</EditableText>
                    </span>
                  </div>
                  <div className="hidden lg:flex flex-none items-center">
                    <div className={`w-4 h-4 rounded-full border-2 flex-none ${i === milestones.length - 1 ? 'bg-lime border-lime' : 'bg-white border-forest-900'}`} />
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-150 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="lg:hidden font-serif text-lg text-forest-900">
                        <EditableText section="storyPage" field={`${m.key}_year`}>{m.year}</EditableText>
                      </span>
                      <h3 className="font-serif text-xl text-gray-900">
                        <EditableText section="storyPage" field={`${m.key}_title`}>{m.title}</EditableText>
                      </h3>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      <EditableText section="storyPage" field={`${m.key}_desc`} multiline>{m.desc}</EditableText>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-24">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.25em] text-gray-400 mb-3">
              <EditableText section="storyPage" field="valuesEyebrow">{sp.valuesEyebrow}</EditableText>
            </p>
            <h2 className="font-serif text-4xl text-gray-900">
              <EditableText section="storyPage" field="valuesHeading">{sp.valuesHeading}</EditableText>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {storyValues.map((v, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-gray-105 shadow-sm">
                <span className="text-3xl mb-4 block">{v.icon}</span>
                <h3 className="font-serif text-xl text-gray-900 mb-3">
                  <EditableText section="storyPage" field={`${v.key}_title`}>{v.title}</EditableText>
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  <EditableText section="storyPage" field={`${v.key}_desc`} multiline>{v.desc}</EditableText>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-forest-900 rounded-3xl p-10 sm:p-14 text-center">
          <p className="text-xs tracking-[0.25em] text-white/50 mb-4">
            <EditableText section="storyPage" field="ctaEyebrow">{sp.ctaEyebrow}</EditableText>
          </p>
          <h2 className="font-serif text-4xl text-white mb-6">
            <EditableText section="storyPage" field="ctaHeading">{sp.ctaHeading}</EditableText>
          </h2>
          <button
            onClick={() => onNavigate?.('shop')}
            className="inline-flex items-center gap-2 bg-lime text-white font-medium px-8 py-4 rounded-full hover:opacity-90 transition-opacity text-sm"
          >
            Shop All Products
          </button>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
