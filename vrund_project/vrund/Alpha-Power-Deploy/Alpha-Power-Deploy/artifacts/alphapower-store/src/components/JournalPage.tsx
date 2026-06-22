import { ArrowRight } from 'lucide-react';
import Footer from './Footer';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';

const articles = [
  {
    id: 1,
    tag: 'Hair & Beard',
    title: 'Why Most Beard Oils Don\'t Work — And What Does',
    excerpt: 'The beard oil market is flooded with products that smell great but do nothing for growth. We break down the science of what follicles actually respond to.',
    image: '/new_assets/products/beardforge/beardforge.png',
    date: 'Jun 10, 2026',
    readTime: '6 min read',
    featured: true,
  },
  {
    id: 2,
    tag: 'Performance',
    title: 'The Pre-Workout Ingredients That Actually Matter',
    excerpt: 'Beta-alanine, creatine, L-citrulline — we rank the clinically-dosed compounds that make a difference, and the ones that are just marketing.',
    image: '/new_assets/products/ignite/ignite.png',
    date: 'Jun 3, 2026',
    readTime: '8 min read',
    featured: false,
  },
  {
    id: 3,
    tag: 'Grooming',
    title: 'The 5-Minute Morning Routine That Changes Everything',
    excerpt: 'We asked 500 AlphaPower customers to track their routines. Here\'s what the most consistent performers actually do before 8am.',
    image: '/new_assets/products/darkwoods/darkwoods.png',
    date: 'May 28, 2026',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: 4,
    tag: 'Wellness',
    title: 'Zinc, Vitamin D, and Testosterone: What the Research Actually Shows',
    excerpt: 'These three nutrients appear in nearly every men\'s supplement. But what does the peer-reviewed evidence say about their impact on male hormones?',
    image: '/new_assets/products/core/core.png',
    date: 'May 18, 2026',
    readTime: '10 min read',
    featured: false,
  },
  {
    id: 5,
    tag: 'Hair & Beard',
    title: 'DHT Blockers: The Science Behind Stopping Hair Loss',
    excerpt: 'Saw palmetto, rosemary oil, and more — we examine each ingredient category for its evidence base and practical protocol.',
    image: '/new_assets/products/rootforce/rootforce.png',
    date: 'May 10, 2026',
    readTime: '9 min read',
    featured: false,
  },
  {
    id: 6,
    tag: 'Personal Care',
    title: 'Why Intimate Skincare Is the Last Frontier in Men\'s Grooming',
    excerpt: 'The category is growing fast — but most men don\'t know where to start. Here\'s a practical, no-nonsense guide.',
    image: '/new_assets/products/midnight/midnight.png',
    date: 'Apr 30, 2026',
    readTime: '7 min read',
    featured: false,
  },
];

const tags = ['All', 'Hair & Beard', 'Performance', 'Grooming', 'Wellness', 'Personal Care'];

export default function JournalPage({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { content } = useContent();
  const jp = content.journalPage;

  const articlesList = [
    {
      id: 1,
      tag: jp.art0_tag,
      title: jp.art0_title,
      excerpt: jp.art0_excerpt,
      image: '/new_assets/products/beardforge/beardforge.png',
      date: 'Jun 10, 2026',
      readTime: '6 min read',
      featured: true,
      key: 'art0',
    },
    {
      id: 2,
      tag: jp.art1_tag,
      title: jp.art1_title,
      excerpt: jp.art1_excerpt,
      image: '/new_assets/products/ignite/ignite.png',
      date: 'Jun 3, 2026',
      readTime: '8 min read',
      featured: false,
      key: 'art1',
    },
    {
      id: 3,
      tag: jp.art2_tag,
      title: jp.art2_title,
      excerpt: jp.art2_excerpt,
      image: '/new_assets/products/darkwoods/darkwoods.png',
      date: 'May 28, 2026',
      readTime: '5 min read',
      featured: false,
      key: 'art2',
    },
    {
      id: 4,
      tag: jp.art3_tag,
      title: jp.art3_title,
      excerpt: jp.art3_excerpt,
      image: '/new_assets/products/core/core.png',
      date: 'May 18, 2026',
      readTime: '10 min read',
      featured: false,
      key: 'art3',
    },
    {
      id: 5,
      tag: jp.art4_tag,
      title: jp.art4_title,
      excerpt: jp.art4_excerpt,
      image: '/new_assets/products/rootforce/rootforce.png',
      date: 'May 10, 2026',
      readTime: '9 min read',
      featured: false,
      key: 'art4',
    },
    {
      id: 6,
      tag: jp.art5_tag,
      title: jp.art5_title,
      excerpt: jp.art5_excerpt,
      image: '/new_assets/products/midnight/midnight.png',
      date: 'Apr 30, 2026',
      readTime: '7 min read',
      featured: false,
      key: 'art5',
    },
  ];

  const featured = articlesList.find(a => a.featured)!;
  const rest = articlesList.filter(a => !a.featured);

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-forest-900 pt-[170px] pb-16 px-6 text-center">
        <p className="text-xs tracking-[0.3em] text-white/50 mb-4">
          <EditableText section="journalPage" field="heroEyebrow">{jp.heroEyebrow}</EditableText>
        </p>
        <h1 className="font-serif text-5xl text-white mb-4">
          <EditableText section="journalPage" field="heroHeading">{jp.heroHeading}</EditableText>
        </h1>
        <p className="text-white/60 max-w-md mx-auto text-sm">
          <EditableText section="journalPage" field="heroSub" multiline>{jp.heroSub}</EditableText>
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="flex gap-2 flex-wrap mb-12">
          {tags.map(t => (
            <button key={t} className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${t === 'All' ? 'bg-forest-900 text-white border-forest-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-0 rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-white">
            <div className="lg:w-1/2 aspect-video lg:aspect-auto bg-gray-50 flex items-center justify-center p-10">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-contain max-h-72" />
            </div>
            <div className="lg:w-1/2 p-8 sm:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-lime/10 text-lime text-xs font-semibold rounded-full">
                  <EditableText section="journalPage" field={`${featured.key}_tag`}>{featured.tag}</EditableText>
                </span>
                <span className="text-xs text-gray-400">Featured</span>
              </div>
              <h2 className="font-serif text-3xl text-gray-900 mb-4 leading-snug">
                <EditableText section="journalPage" field={`${featured.key}_title`}>{featured.title}</EditableText>
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                <EditableText section="journalPage" field={`${featured.key}_excerpt`} multiline>{featured.excerpt}</EditableText>
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400">{featured.date} · {featured.readTime}</p>
                </div>
                <button className="flex items-center gap-2 text-sm font-medium text-forest-900 hover:text-lime transition-colors">
                  Read Article <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map(a => (
            <article key={a.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
              <div className="aspect-video bg-gray-50 flex items-center justify-center p-8">
                <img src={a.image} alt={a.title} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                  <EditableText section="journalPage" field={`${a.key}_tag`}>{a.tag}</EditableText>
                </span>
                <h3 className="font-serif text-xl text-gray-900 mt-3 mb-2 leading-snug group-hover:text-forest-700 transition-colors">
                  <EditableText section="journalPage" field={`${a.key}_title`}>{a.title}</EditableText>
                </h3>
                <p className="text-gray-550 text-xs leading-relaxed line-clamp-3 mb-4">
                  <EditableText section="journalPage" field={`${a.key}_excerpt`} multiline>{a.excerpt}</EditableText>
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-400">{a.date} · {a.readTime}</p>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-lime transition-colors" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
