import { createContext, useContext, useState, type ReactNode } from 'react';

export interface SiteContent {
  hero: {
    desktopImage: string; mobileImage: string;
    slide0_label: string; slide0_headline: string; slide0_italic: string; slide0_cta: string;
    slide1_label: string; slide1_headline: string; slide1_italic: string; slide1_cta: string;
    slide2_label: string; slide2_headline: string; slide2_italic: string; slide2_cta: string;
  };
  trustBar: { item0: string; item1: string; item2: string; item3: string };
  productGrid: { heading: string };
  hairSystem: { eyebrow: string; heading: string; subheading: string };
  scienceSection: { eyebrow: string; heading: string };
  titanWash: { eyebrow: string; heading: string; subheading: string };
  innerEdge: { eyebrow: string; heading: string; subtitle: string };
  gutHealth: { heading: string };
  collections: { eyebrow: string; line1: string; line2: string; line3: string; body: string; bgImage: string };
  stats: {
    stat0_value: string; stat0_label: string; stat0_desc: string;
    stat1_value: string; stat1_label: string; stat1_desc: string;
    stat2_value: string; stat2_label: string; stat2_desc: string;
    stat3_value: string; stat3_label: string; stat3_desc: string;
  };
  newsletter: { eyebrow: string; heading: string; headingItalic: string; description: string };
  shopByNeed: {
    eyebrow: string;
    card0_title: string; card0_desc: string; card0_image: string;
    card1_title: string; card1_desc: string; card1_image: string;
    card2_title: string; card2_desc: string; card2_image: string;
  };
  beforeAfter: {
    eyebrow: string; heading: string;
    beforeImage: string; afterImage: string;
    beforeLabel: string; afterLabel: string;
  };
  testimonials: {
    eyebrow: string;
    item0_quote: string; item0_name: string; item0_photo: string; item0_avatar: string;
    item1_quote: string; item1_name: string; item1_photo: string; item1_avatar: string;
    item2_quote: string; item2_name: string; item2_photo: string; item2_avatar: string;
  };
  gameSection: { eyebrow: string; heading: string; headingItalic: string; subtext: string };
  shopPage: { eyebrow: string; heading: string; subheading: string; heroImage: string };
  storyPage: {
    heroEyebrow: string; heroHeadline: string; heroHeadlineItalic: string; heroSub: string;
    whoEyebrow: string; whoHeading: string; whoBody1: string; whoBody2: string; whoImage: string;
    journeyEyebrow: string; journeyHeading: string;
    valuesEyebrow: string; valuesHeading: string;
    ctaEyebrow: string; ctaHeading: string;
    m0_year: string; m0_title: string; m0_desc: string;
    m1_year: string; m1_title: string; m1_desc: string;
    m2_year: string; m2_title: string; m2_desc: string;
    m3_year: string; m3_title: string; m3_desc: string;
    m4_year: string; m4_title: string; m4_desc: string;
    v0_title: string; v0_desc: string;
    v1_title: string; v1_desc: string;
    v2_title: string; v2_desc: string;
    v3_title: string; v3_desc: string;
  };
  faqPage: { 
    heroEyebrow: string; heroHeading: string; heroSub: string;
    q0: string; a0: string;
    q1: string; a1: string;
    q2: string; a2: string;
    q3: string; a3: string;
    q4: string; a4: string;
    q5: string; a5: string;
    q6: string; a6: string;
    q7: string; a7: string;
    q8: string; a8: string;
    q9: string; a9: string;
    q10: string; a10: string;
    q11: string; a11: string;
    q12: string; a12: string;
  };
  contactPage: {
    heroEyebrow: string; heroHeading: string; heroSub: string;
    email: string; emailSub: string;
    phone: string; phoneSub: string;
    address: string; addressSub: string;
    hours: string; hoursSub: string;
  };
  journalPage: { 
    heroEyebrow: string; heroHeading: string; heroSub: string;
    art0_title: string; art0_excerpt: string; art0_tag: string;
    art1_title: string; art1_excerpt: string; art1_tag: string;
    art2_title: string; art2_excerpt: string; art2_tag: string;
    art3_title: string; art3_excerpt: string; art3_tag: string;
    art4_title: string; art4_excerpt: string; art4_tag: string;
    art5_title: string; art5_excerpt: string; art5_tag: string;
  };
  footer: { tagline: string };
  productImages: {
    p1: string; p2: string; p3: string; p4: string; p5: string;
    p6: string; p7: string; p8: string; p9: string; p10: string;
    p11: string; p12: string; p13: string; p14: string; p15: string;
    p16: string; p17: string; p18: string; p19: string; p20: string;
    // Hover variants (InnerEdgeSection + ProductGrid)
    p1_hover: string; p2_hover: string; p3_hover: string;
    p4_hover: string; p5_hover: string; p6_hover: string;
    p7_hover: string; p8_hover: string;
    p19_hover: string; p20_hover: string;
  };
}

const px = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=400`;

const DEFAULTS: SiteContent = {
  hero: {
    desktopImage: '', mobileImage: '',
    slide0_label: 'THE FULL LINEUP', slide0_headline: 'Premium grooming starts', slide0_italic: 'from within.', slide0_cta: 'Shop Now',
    slide1_label: 'HAIR & BEARD', slide1_headline: 'Strong roots,', slide1_italic: 'strong presence.', slide1_cta: 'Explore',
    slide2_label: 'TITANWASH', slide2_headline: 'Performance shower,', slide2_italic: 'every morning.', slide2_cta: 'Shop All',
  },
  trustBar: { item0: 'Third-party tested', item1: 'All-natural ingredients', item2: 'Science-backed formulas', item3: 'Free shipping $65+' },
  productGrid: { heading: 'Find your supplement' },
  hairSystem: { eyebrow: 'The Growth System', heading: 'Face. Scalp. Covered.', subheading: 'Two precision growth oils. One complete system for beard density and scalp health.' },
  scienceSection: { eyebrow: 'Formulated for Results', heading: 'Every ingredient earns its place.' },
  titanWash: { eyebrow: 'TitanWash Collection', heading: 'Three Scents. One Standard.', subheading: 'High-performance shower gels engineered to cleanse deep, scent longer, and start your day on your own terms.' },
  innerEdge: { eyebrow: 'Daily Performance Stack', heading: 'The Inner Edge.', subtitle: 'CORE builds your foundation. IGNITE fires the engine. The daily stack that changes everything.' },
  gutHealth: { heading: 'The AlphaPower difference' },
  collections: {
    eyebrow: 'OUR COLLECTIONS', line1: 'Strength', line2: 'Growth', line3: 'Performance',
    body: 'AlphaPower products are designed to work synergistically — giving you a complete grooming and wellness system built for the modern man.',
    bgImage: '/new_assets/products/rootforce/rootforce.png',
  },
  stats: {
    stat0_value: '86%', stat0_label: 'Saw Fuller Beard', stat0_desc: 'of users report noticeably fuller beard growth within 6 weeks.',
    stat1_value: '67%', stat1_label: 'More Daily Energy', stat1_desc: 'noticed better energy and reduced fatigue with CORE daily multivitamin.',
    stat2_value: '80%', stat2_label: 'Thicker Hair in 8wk', stat2_desc: 'experienced visible hair thickening with RootForce after 8 weeks.*',
    stat3_value: '75%', stat3_label: 'Reduced Patchiness', stat3_desc: 'rate TitanWash as their favourite shower gel after the first use.',
  },
  newsletter: { eyebrow: 'STAY IN THE LOOP', heading: 'Your grooming journey', headingItalic: 'starts here', description: 'Subscribe for expert grooming tips, new product launches, and exclusive member discounts.' },
  shopByNeed: {
    eyebrow: 'SHOP BY NEED',
    card0_title: 'Shop Daily Health', card0_desc: 'Targeted daily formulas designed to support energy, immunity, and total-body performance from within.', card0_image: '/new_assets/products/core/core.png',
    card1_title: 'Shop Grooming', card1_desc: 'Performance grooming essentials engineered for the modern man — from beard to body.', card1_image: '/new_assets/products/beardforge/beardforge.png',
    card2_title: 'Shop Strength', card2_desc: 'Clinically dosed formulas to push harder, recover faster, and perform at your peak every session.', card2_image: '/new_assets/products/ignite/ignite.png',
  },
  beforeAfter: {
    eyebrow: 'BEFORE & AFTER', heading: 'Experience powerful transformation',
    beforeImage: '/before_hair.png',
    afterImage: '/after_hair.png',
    beforeLabel: 'Before', afterLabel: '3 Month',
  },
  testimonials: {
    eyebrow: 'CUSTOMER STORIES',
    item0_quote: '"I was sceptical about beard oils but BeardForge genuinely changed my game. Fuller, thicker beard in six weeks — my barber noticed before I even mentioned it."', item0_name: 'Marcus D.',
    item0_photo: '/new_assets/products/beardforge/beardforge.png',
    item0_avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    item1_quote: '"CORE is the first multivitamin I\'ve actually felt working. Energy levels are consistently up, and I\'ve barely been ill since starting three months ago."', item1_name: 'James T.',
    item1_photo: '/new_assets/products/core/core.png',
    item1_avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    item2_quote: '"RootForce stopped my hairline from receding — I can see new growth at the temples. Genuinely impressed. Nothing else worked like this."', item2_name: 'Priya K.',
    item2_photo: '/new_assets/products/rootforce/rootforce.png',
    item2_avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  gameSection: { eyebrow: 'BUILD YOUR STACK', heading: 'Find your', headingItalic: 'perfect lineup', subtext: 'Answer 3 quick questions and we\'ll match you with the AlphaPower products built for your goals.' },
  shopPage: {
    eyebrow: 'FULL COLLECTION', heading: 'All Products', subheading: 'Science-backed formulas for grooming, performance, and wellness.',
    heroImage: '/new_assets/hero/hero_pc.png',
  },
  storyPage: {
    heroEyebrow: 'OUR STORY', heroHeadline: 'Built on honesty.', heroHeadlineItalic: 'Proven by science.',
    heroSub: 'AlphaPower began as a rebellion against a grooming industry full of empty promises. We decided to do things differently.',
    whoEyebrow: 'WHO WE ARE', whoHeading: 'A team that refused to accept "good enough"',
    whoBody1: "We're a team of biochemists, barbers, athletes, and everyday men who believed the grooming and wellness market could be better. Not just better packaging — actually better formulas, with ingredients that do what they claim.",
    whoBody2: 'Every product at AlphaPower starts with a question: "What do men actually need, and what does the science say works?" The answer drives everything — from the first draft formula to the final label.',
    whoImage: '/new_assets/products/core/core.png',
    journeyEyebrow: 'OUR JOURNEY', journeyHeading: 'How we got here',
    valuesEyebrow: 'OUR VALUES', valuesHeading: 'What drives us',
    ctaEyebrow: 'READY TO START?', ctaHeading: 'Discover the AlphaPower lineup',
    m0_year: '2018', m0_title: 'The Beginning', m0_desc: 'AlphaPower was founded in a small London lab by two biochemists frustrated with the lack of honest, science-backed grooming products for men.',
    m1_year: '2019', m1_title: 'First Product', m1_desc: 'BeardForge launched to a waiting list of 4,000 men. Within 60 days it sold out twice and earned a 4.9-star rating.',
    m2_year: '2021', m2_title: 'Global Expansion', m2_desc: 'We expanded to the US, Canada and Australia. The CORE multivitamin became our second major launch — our first foray into internal wellness.',
    m3_year: '2023', m3_title: 'Science Partnership', m3_desc: 'AlphaPower partnered with two independent research labs to clinical-test every new formula before it ever reaches the shelf.',
    m4_year: '2025', m4_title: 'Full Ecosystem', m4_desc: "Today AlphaPower offers 20+ products spanning grooming, hair, performance and personal care — each one formulated with the same obsession that started it all.",
    v0_title: 'Science First', v0_desc: 'Every ingredient is chosen for evidence, not trend. We review peer-reviewed research before a formula is even drafted.',
    v1_title: 'Clean Formulation', v1_desc: 'No fillers, no unnecessary additives. Our products contain what they say and nothing more.',
    v2_title: 'Radical Transparency', v2_desc: 'Full ingredient lists, full doses, full honesty. We publish our testing results because we have nothing to hide.',
    v3_title: 'Built for Men', v3_desc: "Men's wellness is underserved. AlphaPower exists specifically to close that gap with products that actually work.",
  },
  faqPage: { 
    heroEyebrow: 'HELP CENTER', heroHeading: 'Frequently Asked Questions', heroSub: "Can't find what you're looking for?",
    q0: 'How long does shipping take?', a0: 'Standard shipping takes 5–7 business days. Express shipping (2–3 days) and Overnight are also available at checkout. Orders over $65 always qualify for free standard shipping.',
    q1: 'Can I change or cancel my order?', a1: 'Orders can be modified or cancelled within 1 hour of placement. After that, they enter fulfilment and cannot be changed. Please contact our support team immediately if you need to make a change.',
    q2: 'Do you ship internationally?', a2: 'Yes — we ship to the US, Canada, UK, Australia, and over 30 more countries. International shipping times vary from 7 to 21 business days depending on the destination.',
    q3: 'How do I track my order?', a3: 'You will receive a tracking link by email as soon as your order is dispatched. You can also log into your account and check Order History at any time.',
    q4: 'What is your return policy?', a4: 'We offer a 30-day hassle-free return policy on all products. Items must be returned in their original condition. Simply contact our support team to initiate a return and we will send a pre-paid return label.',
    q5: 'How long does a refund take?', a5: 'Once we receive your returned item, refunds are processed within 2–3 business days. Depending on your bank, it may take a further 3–5 days to appear in your account.',
    q6: 'What if my product arrived damaged?', a6: 'We are sorry to hear that. Please take a photo of the damaged item and contact us within 48 hours of delivery. We will ship a replacement at no cost to you immediately.',
    q7: 'Are AlphaPower products tested?', a7: 'Yes. Every formula is third-party tested for purity, potency, and safety before it reaches the shelf. We publish our Certificates of Analysis on request.',
    q8: 'Are your products suitable for vegans?', a8: 'Most of our supplements are vegan-friendly. The product page for each item clearly states if it contains any animal-derived ingredients. Our grooming products are 100% vegan.',
    q9: 'Can I take multiple AlphaPower supplements together?', a9: 'Yes — our range is designed to work synergistically. We recommend starting with CORE as a daily foundation, then adding targeted products like IGNITE or RootForce. If you have a medical condition, please consult a doctor first.',
    q10: 'Are there any allergens I should know about?', a10: 'All potential allergens are listed on the product label and on each product page. Our manufacturing facility handles products that may contain soy, gluten, and tree nuts. If you have a severe allergy, please contact us before ordering.',
    q11: 'Do you offer a subscription?', a11: 'Yes! Subscribe & Save gives you 15% off every order, free shipping on all orders, and priority access to new product launches. You can pause, skip, or cancel anytime from your account dashboard.',
    q12: 'How do I manage my subscription?', a12: 'Log into your account and go to Subscriptions. From there you can change the frequency, swap products, pause, or cancel — no phone calls, no hassle.',
  },
  contactPage: {
    heroEyebrow: 'GET IN TOUCH', heroHeading: 'Contact Us', heroSub: "Have a question, concern, or just want to say hello? We'd love to hear from you.",
    email: 'support@alphapower.com', emailSub: 'We reply within 2 hours',
    phone: '+1 (888) 427-7693', phoneSub: 'Mon – Fri, 9am – 6pm EST',
    address: '220 E 42nd St, New York', addressSub: 'New York, NY 10017',
    hours: 'Mon – Fri: 9am – 6pm', hoursSub: 'Sat: 10am – 4pm EST',
  },
  journalPage: { 
    heroEyebrow: 'KNOWLEDGE BASE', heroHeading: 'The AlphaPower Journal', heroSub: 'Grooming science, wellness research, and honest product breakdowns. No fluff.',
    art0_title: 'Why Most Beard Oils Don\'t Work — And What Does', art0_excerpt: 'The beard oil market is flooded with products that smell great but do nothing for growth. We break down the science of what follicles actually respond to.', art0_tag: 'Hair & Beard',
    art1_title: 'The Pre-Workout Ingredients That Actually Matter', art1_excerpt: 'Beta-alanine, creatine, L-citrulline — we rank the clinically-dosed compounds that make a difference, and the ones that are just marketing.', art1_tag: 'Performance',
    art2_title: 'The 5-Minute Morning Routine That Changes Everything', art2_excerpt: 'We asked 500 AlphaPower customers to track their routines. Here\'s what the most consistent performers actually do before 8am.', art2_tag: 'Grooming',
    art3_title: 'Zinc, Vitamin D, and Testosterone: What the Research Actually Shows', art3_excerpt: 'These three nutrients appear in nearly every men\'s supplement. But what does the peer-reviewed evidence say about their impact on male hormones?', art3_tag: 'Wellness',
    art4_title: 'DHT Blockers: The Science Behind Stopping Hair Loss', art4_excerpt: 'Saw palmetto, rosemary oil, and more — we examine each ingredient category for its evidence base and practical protocol.', art4_tag: 'Hair & Beard',
    art5_title: 'Why Intimate Skincare Is the Last Frontier in Men\'s Grooming', art5_excerpt: 'The category is growing fast — but most men don\'t know where to start. Here\'s a practical, no-nonsense guide.', art5_tag: 'Personal Care',
  },
  footer: { tagline: 'Science-backed grooming and wellness products designed to help men look, feel, and perform at their best.' },
  productImages: {
    p1: '/new_assets/products/beardforge/beardforge.png',
    p2: '/new_assets/products/core/core.png',
    p3: '/new_assets/products/ignite/ignite.png',
    p4: '/new_assets/products/midnight/midnight.png',
    p5: '/new_assets/products/rootforce/rootforce.png',
    p6: '/new_assets/products/darkwoods/darkwoods.png',
    p7: '/new_assets/products/icestrom/icestrom.png',
    p8: px('4046319'),
    p9: px('3735655'),
    p10: px('1640773'),
    p11: px('3683074'),
    p12: px('1640777'),
    p13: px('5946081'),
    p14: px('3823488'),
    p15: px('807598'),
    p16: px('3768916'),
    p17: px('4046316'),
    p18: px('3737579'),
    p19: '/new_assets/products/oceansteel/oceansteel.png',
    p20: '/new_assets/products/smoothzone/smoothzone.png',
    // Hover variants (InnerEdgeSection + ProductGrid)
    p1_hover: '/new_assets/products/beardforge/beardforge_oil.png',
    p2_hover: '/new_assets/products/core/core_pills.png',
    p3_hover: '/new_assets/products/ignite/ignite_pills.png',
    p4_hover: '/new_assets/products/midnight/midnight_back.png',
    p5_hover: '/new_assets/products/rootforce/rootforce_oil.png',
    p6_hover: '/new_assets/products/darkwoods/darkwoods_back.png',
    p7_hover: '/new_assets/products/icestrom/icestrom_back.png',
    p8_hover: '/new_assets/products/titanwash/3 titan wash in 1.png',
    p19_hover: '/new_assets/products/oceansteel/oceansteel_back.png',
    p20_hover: '/new_assets/products/smoothzone/smoothzone_back.png',
  },
};

const CONTENT_KEY = 'ap_site_content';
const CONTENT_VERSION = 'v2'; // bump this whenever defaults change
const CONTENT_VERSION_KEY = 'ap_site_content_version';

function loadContent(): SiteContent {
  try {
    // If version mismatch, clear old cache so new defaults take effect
    if (localStorage.getItem(CONTENT_VERSION_KEY) !== CONTENT_VERSION) {
      localStorage.removeItem(CONTENT_KEY);
      localStorage.setItem(CONTENT_VERSION_KEY, CONTENT_VERSION);
    }
    const stored = JSON.parse(localStorage.getItem(CONTENT_KEY) || '{}');
    return deepMerge(DEFAULTS, stored);
  } catch { return DEFAULTS; }
}

function deepMerge<T extends object>(defaults: T, overrides: Partial<T>): T {
  const result = { ...defaults };
  for (const key in overrides) {
    const val = overrides[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      (result as Record<string, unknown>)[key] = deepMerge((defaults as Record<string, unknown>)[key] as object, val as object);
    } else if (val !== undefined) {
      (result as Record<string, unknown>)[key] = val;
    }
  }
  return result;
}

interface ContentContextType {
  content: SiteContent;
  updateSection: <K extends keyof SiteContent>(section: K, fields: Partial<SiteContent[K]>) => void;
  saveContent: () => void;
  resetSection: <K extends keyof SiteContent>(section: K) => void;
  defaults: SiteContent;
}

const ContentContext = createContext<ContentContextType | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(loadContent);

  const updateSection = <K extends keyof SiteContent>(section: K, fields: Partial<SiteContent[K]>) => {
    setContent(prev => ({
      ...prev,
      [section]: { ...prev[section], ...fields },
    }));
  };

  const saveContent = () => {
    localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
  };

  const resetSection = <K extends keyof SiteContent>(section: K) => {
    setContent(prev => ({ ...prev, [section]: DEFAULTS[section] }));
  };

  return (
    <ContentContext.Provider value={{ content, updateSection, saveContent, resetSection, defaults: DEFAULTS }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}

export function getProductImage(content: SiteContent, id: number): string {
  return (content.productImages as Record<string, string>)[`p${id}`] || '';
}

export function getProductHoverImage(content: SiteContent, id: number): string {
  return (content.productImages as Record<string, string>)[`p${id}_hover`] || '';
}
