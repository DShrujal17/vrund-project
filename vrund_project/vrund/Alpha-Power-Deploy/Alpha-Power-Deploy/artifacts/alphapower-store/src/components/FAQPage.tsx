import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Footer from './Footer';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

const sections = [
  {
    category: 'Orders & Shipping',
    items: [
      { q: 'How long does shipping take?', a: 'Standard shipping takes 5–7 business days. Express shipping (2–3 days) and Overnight are also available at checkout. Orders over $65 always qualify for free standard shipping.' },
      { q: 'Can I change or cancel my order?', a: 'Orders can be modified or cancelled within 1 hour of placement. After that, they enter fulfilment and cannot be changed. Please contact our support team immediately if you need to make a change.' },
      { q: 'Do you ship internationally?', a: 'Yes — we ship to the US, Canada, UK, Australia, and over 30 more countries. International shipping times vary from 7 to 21 business days depending on the destination.' },
      { q: 'How do I track my order?', a: 'You will receive a tracking link by email as soon as your order is dispatched. You can also log into your account and check Order History at any time.' },
    ],
  },
  {
    category: 'Returns & Refunds',
    items: [
      { q: 'What is your return policy?', a: 'We offer a 30-day hassle-free return policy on all products. Items must be returned in their original condition. Simply contact our support team to initiate a return and we will send a pre-paid return label.' },
      { q: 'How long does a refund take?', a: 'Once we receive your returned item, refunds are processed within 2–3 business days. Depending on your bank, it may take a further 3–5 days to appear in your account.' },
      { q: 'What if my product arrived damaged?', a: 'We are sorry to hear that. Please take a photo of the damaged item and contact us within 48 hours of delivery. We will ship a replacement at no cost to you immediately.' },
    ],
  },
  {
    category: 'Products & Ingredients',
    items: [
      { q: 'Are AlphaPower products tested?', a: 'Yes. Every formula is third-party tested for purity, potency, and safety before it reaches the shelf. We publish our Certificates of Analysis on request.' },
      { q: 'Are your products suitable for vegans?', a: 'Most of our supplements are vegan-friendly. The product page for each item clearly states if it contains any animal-derived ingredients. Our grooming products are 100% vegan.' },
      { q: 'Can I take multiple AlphaPower supplements together?', a: 'Yes — our range is designed to work synergistically. We recommend starting with CORE as a daily foundation, then adding targeted products like IGNITE or RootForce. If you have a medical condition, please consult a doctor first.' },
      { q: 'Are there any allergens I should know about?', a: 'All potential allergens are listed on the product label and on each product page. Our manufacturing facility handles products that may contain soy, gluten, and tree nuts. If you have a severe allergy, please contact us before ordering.' },
    ],
  },
  {
    category: 'Subscriptions',
    items: [
      { q: 'Do you offer a subscription?', a: 'Yes! Subscribe & Save gives you 15% off every order, free shipping on all orders, and priority access to new product launches. You can pause, skip, or cancel anytime from your account dashboard.' },
      { q: 'How do I manage my subscription?', a: 'Log into your account and go to Subscriptions. From there you can change the frequency, swap products, pause, or cancel — no phone calls, no hassle.' },
    ],
  },
];

function FAQItem({ q, a, keyQ, keyA }: { q: string; a: string; keyQ: string; keyA: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-5 text-left gap-4"
      >
        <span className="font-medium text-gray-900 text-sm sm:text-base">
          <EditableText section="faqPage" field={keyQ}>{q}</EditableText>
        </span>
        <ChevronDown className={`w-5 h-5 text-gray-400 flex-none transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-60 pb-5' : 'max-h-0'}`}>
        <p className="text-sm text-gray-500 leading-relaxed pr-6">
          <EditableText section="faqPage" field={keyA} multiline>{a}</EditableText>
        </p>
      </div>
    </div>
  );
}

export default function FAQPage({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { content } = useContent();
  const fp = content.faqPage;

  const faqSections = [
    {
      category: 'Orders & Shipping',
      items: [
        { q: fp.q0, a: fp.a0, keyQ: 'q0', keyA: 'a0' },
        { q: fp.q1, a: fp.a1, keyQ: 'q1', keyA: 'a1' },
        { q: fp.q2, a: fp.a2, keyQ: 'q2', keyA: 'a2' },
        { q: fp.q3, a: fp.a3, keyQ: 'q3', keyA: 'a3' },
      ],
    },
    {
      category: 'Returns & Refunds',
      items: [
        { q: fp.q4, a: fp.a4, keyQ: 'q4', keyA: 'a4' },
        { q: fp.q5, a: fp.a5, keyQ: 'q5', keyA: 'a5' },
        { q: fp.q6, a: fp.a6, keyQ: 'q6', keyA: 'a6' },
      ],
    },
    {
      category: 'Products & Ingredients',
      items: [
        { q: fp.q7, a: fp.a7, keyQ: 'q7', keyA: 'a7' },
        { q: fp.q8, a: fp.a8, keyQ: 'q8', keyA: 'a8' },
        { q: fp.q9, a: fp.a9, keyQ: 'q9', keyA: 'a9' },
        { q: fp.q10, a: fp.a10, keyQ: 'q10', keyA: 'a10' },
      ],
    },
    {
      category: 'Subscriptions',
      items: [
        { q: fp.q11, a: fp.a11, keyQ: 'q11', keyA: 'a11' },
        { q: fp.q12, a: fp.a12, keyQ: 'q12', keyA: 'a12' },
      ],
    },
  ];

  const [activeSection, setActiveSection] = useState(faqSections[0].category);

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-forest-900 pt-[170px] pb-16 px-6 text-center">
        <p className="text-xs tracking-[0.3em] text-white/50 mb-4">
          <EditableText section="faqPage" field="heroEyebrow">{fp.heroEyebrow}</EditableText>
        </p>
        <h1 className="font-serif text-5xl text-white mb-4">
          <EditableText section="faqPage" field="heroHeading">{fp.heroHeading}</EditableText>
        </h1>
        <p className="text-white/60 max-w-md mx-auto">
          <EditableText section="faqPage" field="heroSub" multiline>{fp.heroSub}</EditableText>{' '}
          <button onClick={() => onNavigate?.('contact')} className="text-lime underline underline-offset-2">Contact our team</button>
        </p>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 py-16">
        <div className="flex gap-2 flex-wrap justify-center mb-12">
          {faqSections.map(s => (
            <button
              key={s.category}
              onClick={() => setActiveSection(s.category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeSection === s.category ? 'bg-forest-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-400'}`}
            >
              {s.category}
            </button>
          ))}
        </div>

        {faqSections.filter(s => s.category === activeSection).map(section => (
          <div key={section.category} className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-sm">
            <h2 className="font-serif text-2xl text-gray-900 mb-6">{section.category}</h2>
            <div>
              {section.items.map(item => (
                <FAQItem key={item.keyQ} q={item.q} a={item.a} keyQ={item.keyQ} keyA={item.keyA} />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-12 bg-forest-900 rounded-3xl p-10 text-center">
          <h3 className="font-serif text-2xl text-white mb-3">Still have questions?</h3>
          <p className="text-white/60 text-sm mb-6">Our team typically responds within 2 hours during business hours.</p>
          <button
            onClick={() => onNavigate?.('contact')}
            className="inline-flex items-center gap-2 bg-lime text-white font-medium px-8 py-4 rounded-full hover:opacity-90 transition-opacity text-sm"
          >
            Contact Support
          </button>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
