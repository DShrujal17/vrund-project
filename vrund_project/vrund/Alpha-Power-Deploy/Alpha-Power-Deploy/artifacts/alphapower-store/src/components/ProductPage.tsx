import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Zap, Package, RefreshCw, CreditCard, Store, ChevronRight, ChevronLeft, ChevronDown, ChevronUp, Share2, Facebook, ArrowLeft, Star, Heart, X } from 'lucide-react';
import Footer from './Footer';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import EditableProductText from './EditableProductText';
import EditableProductImage from './EditableProductImage';

const videoAvatars = [
  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
  'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=200',
];

interface ProductReview {
  id: string;
  productId: number;
  name: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  images: string[];
  videos: string[];
  isVerified: boolean;
}

export default function ProductPage({ productId, onNavigate }: { productId: number; onNavigate?: (page: string, id?: number) => void }) {
  const { products } = useProducts();
  const product = products.find((p) => p.id === productId) ?? products[0];
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 2);
  const fallbackRelated = products.filter((p) => p.id !== product.id).slice(0, 2);

  const [mainImg, setMainImg] = useState(0);
  const [size, setSize] = useState(product.size);
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>('details');
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useAuth();

  // Reviews state
  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    try {
      const stored = localStorage.getItem('ap_product_reviews');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {}
    
    // Default 2 demo reviews for each product initially
    const initialAll: ProductReview[] = [];
    const prodList = products.length > 0 ? products : [product];
    prodList.forEach(p => {
      initialAll.push(
        {
          id: `demo-1-${p.id}`,
          productId: p.id,
          name: 'Sarah M.',
          rating: 5,
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          title: 'Absolutely fantastic results!',
          body: 'I have been using this product for a couple of weeks now and it has completely changed my daily routine. The texture and quality are outstanding.',
          images: ['https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=600'],
          videos: [],
          isVerified: true,
        },
        {
          id: `demo-2-${p.id}`,
          productId: p.id,
          name: 'James L.',
          rating: 4,
          date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          title: 'Very premium feel and good ingredients',
          body: 'Solid packaging and very clean formulation. It feels premium and works exactly as described. Marked down one star only due to slightly slow shipping.',
          images: [],
          videos: ['https://assets.mixkit.co/videos/preview/mixkit-skin-cream-organic-product-40176-large.mp4'],
          isVerified: true,
        }
      );
    });
    localStorage.setItem('ap_product_reviews', JSON.stringify(initialAll));
    return initialAll;
  });

  // Form states
  const [showWriteForm, setShowWriteForm] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [formName, setFormName] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formBody, setFormBody] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadedVideos, setUploadedVideos] = useState<string[]>([]);
  const [showMediaOnly, setShowMediaOnly] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = ev.target?.result as string;
        if (!result) return;
        if (file.type.startsWith('image/')) {
          setUploadedImages(prev => [...prev, result]);
        } else if (file.type.startsWith('video/')) {
          setUploadedVideos(prev => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmitReview = () => {
    if (!formName.trim() || !formTitle.trim() || !formBody.trim()) {
      alert('Please fill out all fields before submitting.');
      return;
    }
    
    const newReview: ProductReview = {
      id: `review-${Date.now()}`,
      productId: product.id,
      name: formName.trim(),
      rating: formRating,
      date: new Date().toISOString(),
      title: formTitle.trim(),
      body: formBody.trim(),
      images: uploadedImages,
      videos: uploadedVideos,
      isVerified: true,
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('ap_product_reviews', JSON.stringify(updated));

    // Clear form inputs
    setFormName('');
    setFormTitle('');
    setFormBody('');
    setUploadedImages([]);
    setUploadedVideos([]);
    setShowWriteForm(false);
  };

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const averageRating = productReviews.length > 0 
    ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length 
    : 5;

  const filteredReviews = showMediaOnly 
    ? productReviews.filter(r => r.images.length > 0 || r.videos.length > 0)
    : productReviews;

  const [activeMediaIdx, setActiveMediaIdx] = useState<number | null>(null);

  // Flatten review media into a unified list
  const reviewMediaList: { src: string; type: 'image' | 'video'; review: ProductReview; globalIndex: number }[] = [];
  let globalMediaCounter = 0;
  productReviews.forEach(rev => {
    rev.images.forEach(img => {
      reviewMediaList.push({ src: img, type: 'image', review: rev, globalIndex: globalMediaCounter++ });
    });
    rev.videos.forEach(vid => {
      reviewMediaList.push({ src: vid, type: 'video', review: rev, globalIndex: globalMediaCounter++ });
    });
  });

  const toggle = (s: string) => setOpenSection((prev) => (prev === s ? null : s));

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image, variant: size }, qty);
  };

  const displayRelated = related.length > 0 ? related : fallbackRelated;

  // Make sure mainImg bounds are safe if gallery size is updated dynamically
  const activeImgIdx = mainImg < product.images.length ? mainImg : 0;

  return (
    <div className="min-h-screen bg-cream pt-[106px]">
      {/* Breadcrumb */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
          <button onClick={() => onNavigate?.('home')} className="hover:text-gray-900 transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate?.('shop')} className="hover:text-gray-900 transition-colors">{product.category}</button>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pb-16">
        <button
          onClick={() => onNavigate?.('shop')}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
          {/* Image panel */}
          <div>
            <div className="bg-gray-50 rounded-2xl sm:rounded-3xl overflow-hidden aspect-square mb-3 flex items-center justify-center p-6 sm:p-8">
              {product.images.length > 0 ? (
                <EditableProductImage
                  productId={product.id}
                  field="images"
                  index={activeImgIdx}
                  src={product.images[activeImgIdx]}
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply"
                  wrapperClassName="w-full h-full flex items-center justify-center"
                />
              ) : (
                <div className="text-gray-300">No image uploaded</div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 sm:gap-3 flex-wrap">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImg(i)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all flex items-center justify-center bg-gray-50 p-1.5 ${
                      i === activeImgIdx ? 'border-gray-900' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info panel */}
          <div>
            <p className="text-xs font-medium tracking-widest text-gray-400 mb-2 uppercase">
              <EditableProductText productId={product.id} field="category">
                {product.category}
              </EditableProductText>
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-gray-900 mb-2 leading-snug">
              <EditableProductText productId={product.id} field="name">
                {product.name}
              </EditableProductText>
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400 gap-0.5">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(averageRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-xs text-gray-500">({averageRating.toFixed(1)} · {productReviews.length} review{productReviews.length !== 1 ? 's' : ''})</span>
            </div>

            <p className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">
              $
              <EditableProductText productId={product.id} field="price">
                {product.price.toString()}
              </EditableProductText>
              .00
            </p>
            <div className="text-sm text-gray-600 leading-relaxed mb-6">
              <EditableProductText productId={product.id} field="description" multiline>
                {product.description}
              </EditableProductText>
            </div>

            <ul className="space-y-2 mb-6">
              {product.benefits.map((b, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-4 h-4 rounded-full bg-lime/20 text-lime flex items-center justify-center flex-none text-[10px] font-bold">✓</span>
                  <EditableProductText productId={product.id} field="benefits" index={idx}>
                    {b}
                  </EditableProductText>
                </li>
              ))}
            </ul>

            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-3"><span className="font-medium">Size:</span> {size}</p>
              <div className="flex gap-2 flex-wrap">
                {['24 Capsule', '32 Capsules'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                      size === s ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {product.stock <= 10 && product.stock > 0 && (
              <p className="text-sm text-orange-600 flex items-center gap-1.5 mb-5">
                <span className="w-4 h-4 rounded-full border-2 border-orange-600 flex items-center justify-center text-[10px] font-bold">!</span>
                Only {product.stock} items in stock!
              </p>
            )}
            {product.stock === 0 && (
              <p className="text-sm text-red-650 flex items-center gap-1.5 mb-5">
                Out of Stock
              </p>
            )}

            <div className="flex gap-3 mb-4">
              <div className="flex items-center border border-gray-200 rounded-full px-4 gap-4 bg-white flex-none">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-gray-600 hover:text-gray-900 py-3">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium w-5 text-center">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="text-gray-600 hover:text-gray-900 py-3">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-900 font-medium text-sm py-3.5 rounded-full hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <ShoppingCart className="w-4 h-4" /> Add To Cart
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center bg-white hover:bg-gray-50 transition-all flex-none relative"
                title="Toggle Wishlist"
              >
                <motion.div
                  key={isInWishlist(product.id) ? 'loved' : 'unloved'}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ type: 'spring', duration: 0.4 }}
                >
                  <Heart className={`w-5 h-5 transition-colors ${isInWishlist(product.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`} />
                </motion.div>
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full bg-lime text-white font-medium text-sm py-4 rounded-full hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mb-7 disabled:opacity-50"
            >
              <Zap className="w-4 h-4" /> Buy It Now
            </button>

            <div className="flex justify-around text-center mb-7">
              {[
                { Icon: Package, label: 'Free shipping' },
                { Icon: RefreshCw, label: 'Easy return' },
                { Icon: CreditCard, label: 'Safe checkout' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-xs text-gray-500">
                  <Icon className="w-5 h-5 text-gray-400" />
                  {label}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border border-gray-200 rounded-2xl px-5 py-4 mb-7">
              <div className="flex items-center gap-3">
                <Store className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Pickup available at LA Store</p>
                  <p className="text-xs text-gray-500 mt-0.5">Usually ready in 24 hours</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>

            <div className="mb-7">
              <p className="font-serif text-xl text-gray-900 mb-4">Video Feedbacks</p>
              <div className="flex gap-3 flex-wrap">
                {videoAvatars.map((src, i) => (
                  <button key={i} className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-white hover:ring-lime transition-all">
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {[
              { key: 'details', label: 'Product Details', content: product.description },
              { key: 'ingredients', label: 'Key Ingredients', content: product.ingredients.map((i) => `${i.name}: ${i.desc}`).join(' · ') },
              { key: 'usage', label: 'How to Use', content: `Take ${size === '24 Capsule' ? '2' : '3'} capsules daily with a full glass of water, preferably with a meal. For best results, use consistently for at least 30 days.` },
            ].map(({ key, label, content }) => (
              <div key={key} className="border-t border-gray-100 py-4">
                <button onClick={() => toggle(key)} className="flex items-center justify-between w-full text-left">
                  <span className="font-medium text-gray-900">{label}</span>
                  {openSection === key ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                {openSection === key && (
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">{content}</p>
                )}
              </div>
            ))}

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Share:</span>
                <button className="text-gray-500 hover:text-blue-600 transition-colors"><Facebook className="w-4 h-4" /></button>
                <button className="text-gray-500 hover:text-gray-900 transition-colors"><Share2 className="w-4 h-4" /></button>
              </div>
              <button className="text-xs border border-gray-200 px-4 py-2 rounded-full hover:bg-gray-50 transition-colors">
                Need Help?
              </button>
            </div>
          </div>
        </div>

        {/* Related products */}
        {displayRelated.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl text-gray-900 mb-6">Complete The Look</h2>
            <div className="space-y-3 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4 max-w-2xl">
              {displayRelated.map((p) => (
                <div key={p.id} className="flex items-center gap-4 border border-gray-100 rounded-2xl p-4 bg-white">
                  <div className="w-14 h-14 bg-gray-50 rounded-xl overflow-hidden flex-none flex items-center justify-center p-1">
                    <img src={p.image} alt={p.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 leading-snug">{p.name}</p>
                    <p className="text-sm text-gray-500">${p.price}.00</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); addItem({ id: p.id, name: p.name, price: p.price, image: p.image }); }}
                    className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-lime transition-colors flex-none"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ingredients */}
        {product.ingredients && product.ingredients.length > 0 && (
          <div className="mt-20 font-sans">
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.25em] text-gray-400 font-medium mb-3">OUR INGREDIENTS</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-gray-900">For us, ingredients matter</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {product.ingredients.map((ing, idx) => (
                <div key={idx} className="bg-gray-50 rounded-3xl p-6 text-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4">
                    <EditableProductImage
                      productId={product.id}
                      field="ingredients"
                      index={idx}
                      src={ing.image}
                      alt={ing.name}
                      className="w-full h-full object-cover"
                      wrapperClassName="w-full h-full"
                    />
                  </div>
                  <h3 className="font-serif text-lg text-gray-900 mb-2">
                    <EditableProductText productId={product.id} field="ingredients" index={idx} subfield="name">
                      {ing.name}
                    </EditableProductText>
                  </h3>
                  <div className="text-sm text-gray-500 leading-relaxed">
                    <EditableProductText productId={product.id} field="ingredients" index={idx} subfield="desc" multiline>
                      {ing.desc}
                    </EditableProductText>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customer Reviews Section */}
        <div className="mt-20 border-t border-gray-200 pt-16 font-sans">
          <h2 className="font-serif text-3xl text-gray-900 leading-tight mb-8 text-left">Customer Reviews</h2>
          
          {/* Customer Media Gallery Row (Flipkart/Amazon style) */}
          {reviewMediaList.length > 0 && (
            <div className="mb-10 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4 text-left">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Images & Videos from Customers</h3>
              <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
                {reviewMediaList.map((media) => (
                  <div
                    key={media.globalIndex}
                    onClick={() => setActiveMediaIdx(media.globalIndex)}
                    className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center p-1 bg-gray-50 hover:border-forest-400 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex-none group"
                  >
                    {media.type === 'image' ? (
                      <img src={media.src} alt="" className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full relative">
                        <video src={media.src} className="w-full h-full object-cover rounded-xl" />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-xl group-hover:bg-black/20 transition-colors">
                          <span className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md">
                            <span className="ml-0.5 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-gray-900" />
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            {/* Ratings distribution & Summary */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-5xl font-bold text-gray-900 leading-none">{averageRating.toFixed(1)}</span>
                <div>
                  <div className="flex text-yellow-400 gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-5 h-5 ${s <= Math.round(averageRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-505 mt-1">Based on {productReviews.length} verified review{productReviews.length !== 1 ? 's' : ''}</p>
                </div>
              </div>
              
              {/* Distribution Bars */}
              <div className="space-y-2.5 max-w-[280px]">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = productReviews.filter(r => r.rating === stars).length;
                  const pct = productReviews.length > 0 ? (count / productReviews.length) * 100 : 0;
                  return (
                    <div key={stars} className="flex items-center gap-3 text-xs">
                      <span className="w-8 text-gray-500 font-medium">{stars} star</span>
                      <div className="flex-1 h-2 bg-gray-205 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-400 transition-all duration-500" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-8 text-right text-gray-400 font-medium">{pct.toFixed(0)}%</span>
                    </div>
                  );
                })}
              </div>

              {/* Write a review button toggle */}
              <button 
                onClick={() => setShowWriteForm(w => !w)}
                className="w-full sm:w-auto border border-gray-200 hover:border-gray-400 bg-white text-gray-700 text-sm font-semibold px-6 py-3 rounded-full hover:bg-gray-50 transition-colors shadow-sm"
              >
                {showWriteForm ? 'Cancel Review' : 'Write a Review'}
              </button>
            </div>

            {/* Reviews List & Write Form */}
            <div className="lg:col-span-8 space-y-6">
              {/* Write Form */}
              <AnimatePresence>
                {showWriteForm && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden border border-gray-200 rounded-3xl p-6 bg-white shadow-sm space-y-5"
                  >
                    <h3 className="font-serif text-xl text-gray-900">Share your experience</h3>
                    <div className="space-y-4">
                      {/* Rating Selector */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Rating</label>
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setFormRating(s)}
                              onMouseEnter={() => setHoverRating(s)}
                              onMouseLeave={() => setHoverRating(0)}
                              className="text-yellow-400 hover:scale-110 active:scale-95 transition-transform"
                            >
                              <Star className={`w-8 h-8 ${s <= (hoverRating || formRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Title & Name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-505 uppercase mb-1.5">Your Name</label>
                          <input
                            type="text"
                            required
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            placeholder="e.g. Sarah M."
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-550 uppercase mb-1.5">Review Title</label>
                          <input
                            type="text"
                            required
                            value={formTitle}
                            onChange={(e) => setFormTitle(e.target.value)}
                            placeholder="e.g. Absolutely fantastic results!"
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all bg-gray-50"
                          />
                        </div>
                      </div>

                      {/* Body message */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-550 uppercase mb-1.5">Review Comments</label>
                        <textarea
                          required
                          rows={4}
                          value={formBody}
                          onChange={(e) => setFormBody(e.target.value)}
                          placeholder="Share details about what you liked or disliked about this product..."
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all resize-none bg-gray-50"
                        />
                      </div>

                      {/* Media File Upload */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-550 uppercase mb-1.5">Add Photos or Videos</label>
                        <input
                          type="file"
                          multiple
                          accept="image/*,video/*"
                          onChange={handleFileChange}
                          className="w-full text-xs text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gray-105 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer file:cursor-pointer"
                        />
                        
                        {/* Upload Previews */}
                        {(uploadedImages.length > 0 || uploadedVideos.length > 0) && (
                          <div className="flex gap-3 flex-wrap mt-3">
                            {uploadedImages.map((src, i) => (
                              <div key={i} className="relative w-14 h-14 border border-gray-200 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                                <img src={src} className="max-h-full max-w-full object-contain" />
                                <button type="button" onClick={() => setUploadedImages(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-0.5 right-0.5 bg-black/60 hover:bg-black text-white rounded-full p-0.5 text-[8px] leading-none">✕</button>
                              </div>
                            ))}
                            {uploadedVideos.map((src, i) => (
                              <div key={i} className="relative w-14 h-14 border border-gray-200 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                                <video src={src} className="max-h-full max-w-full object-contain animate-pulse bg-gray-900" />
                                <button type="button" onClick={() => setUploadedVideos(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-0.5 right-0.5 bg-black/60 hover:bg-black text-white rounded-full p-0.5 text-[8px] leading-none">✕</button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Submit button */}
                      <button
                        type="button"
                        onClick={handleSubmitReview}
                        className="w-full bg-forest-900 text-white font-medium text-sm py-3.5 rounded-full hover:bg-forest-800 transition-colors shadow-sm"
                      >
                        Submit Review
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Review List Actions (Media Filter Toggle) */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 flex-wrap gap-3">
                <span className="text-sm font-semibold text-gray-800">{filteredReviews.length} Review{filteredReviews.length !== 1 ? 's' : ''}</span>
                <button
                  onClick={() => setShowMediaOnly(m => !m)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                    showMediaOnly 
                      ? 'bg-lime text-white border-lime shadow-sm' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {showMediaOnly ? 'Showing media reviews only ✓' : 'Filter: Reviews with photos/videos'}
                </button>
              </div>

              {/* Feed list */}
              <div className="space-y-6">
                {filteredReviews.length === 0 ? (
                  <div className="py-12 text-center bg-white rounded-3xl border border-gray-100">
                    <p className="text-gray-400 text-sm">No reviews match your selected filter.</p>
                  </div>
                ) : (
                  filteredReviews.map((rev) => (
                    <div key={rev.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-3 hover:shadow-md transition-shadow duration-300">
                      <div className="flex justify-between items-start gap-4 flex-wrap">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-gray-900">{rev.name}</span>
                            {rev.isVerified && (
                              <span className="text-[9px] text-green-600 bg-green-55 px-2 py-0.5 rounded-full font-bold">Verified Buyer</span>
                            )}
                          </div>
                          <div className="flex text-yellow-400 gap-0.5 mt-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-gray-400">{new Date(rev.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm sm:text-base leading-snug">{rev.title}</h4>
                        <p className="text-xs sm:text-sm text-gray-650 leading-relaxed mt-1.5 whitespace-pre-line text-left">{rev.body}</p>
                      </div>

                      {/* Review Media Attachments */}
                      {(rev.images.length > 0 || rev.videos.length > 0) && (
                        <div className="flex gap-3 flex-wrap pt-2">
                          {rev.images.map((img, i) => {
                            const mediaIndex = reviewMediaList.findIndex(m => m.src === img);
                            return (
                              <div 
                                key={i} 
                                className="w-20 h-20 bg-gray-50 border border-gray-100 hover:border-gray-300 rounded-xl overflow-hidden flex items-center justify-center p-1.5 shadow-sm cursor-pointer hover:shadow-md transition-all group"
                                onClick={() => {
                                  if (mediaIndex !== -1) {
                                    setActiveMediaIdx(mediaIndex);
                                  }
                                }}
                                title="Click to view full image in gallery"
                              >
                                <img src={img} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                              </div>
                            );
                          })}
                          {rev.videos.map((vid, i) => {
                            const mediaIndex = reviewMediaList.findIndex(m => m.src === vid);
                            return (
                              <div 
                                key={i} 
                                className="relative w-24 h-20 bg-gray-50 border border-gray-100 hover:border-gray-300 rounded-xl overflow-hidden flex items-center justify-center p-1 shadow-sm cursor-pointer hover:shadow-md transition-all group"
                                onClick={() => {
                                  if (mediaIndex !== -1) {
                                    setActiveMediaIdx(mediaIndex);
                                  }
                                }}
                                title="Click to play video in gallery"
                              >
                                <video src={vid} className="max-h-full max-w-full object-cover rounded-lg" />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-lg group-hover:bg-black/20 transition-colors">
                                  <span className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-md">
                                    <span className="ml-0.5 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-gray-900" />
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Media Viewer Modal */}
      <AnimatePresence>
        {activeMediaIdx !== null && reviewMediaList[activeMediaIdx] && (() => {
          const media = reviewMediaList[activeMediaIdx];
          const rev = media.review;
          
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 select-none"
              onClick={() => setActiveMediaIdx(null)}
            >
              {/* Floating Close button in the absolute top-right of screen */}
              <button
                onClick={() => setActiveMediaIdx(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-[60] w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none shadow-lg backdrop-blur-sm"
                title="Close gallery (Esc)"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Lightbox Container Card */}
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative w-full max-w-5xl h-[85vh] md:h-[80vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
                onClick={(e) => e.stopPropagation()} // Prevent closing on clicking inside the card
              >
                {/* Left Side: Media Viewer */}
                <div className="w-full md:w-3/5 h-[45%] md:h-full bg-gray-950 flex items-center justify-center relative overflow-hidden group/media">
                  {media.type === 'image' ? (
                    <img 
                      src={media.src} 
                      alt={rev.title} 
                      className="max-w-full max-h-full object-contain pointer-events-none" 
                    />
                  ) : (
                    <video 
                      src={media.src} 
                      controls 
                      autoPlay 
                      className="max-w-full max-h-full object-contain" 
                    />
                  )}

                  {/* Nav Arrows */}
                  {reviewMediaList.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMediaIdx(prev => prev !== null ? (prev - 1 + reviewMediaList.length) % reviewMediaList.length : null);
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-105"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMediaIdx(prev => prev !== null ? (prev + 1) % reviewMediaList.length : null);
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-105"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}

                  {/* Media Counter Badge */}
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider">
                    {activeMediaIdx + 1} / {reviewMediaList.length}
                  </div>
                </div>

                {/* Right Side: Sidebar with Review Details */}
                <div className="w-full md:w-2/5 h-[55%] md:h-full bg-white flex flex-col justify-between p-5 sm:p-7 overflow-y-auto">
                  {/* Header / Reviewer info */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-gray-900 text-sm sm:text-base">{rev.name}</span>
                        {rev.isVerified && (
                          <span className="text-[9px] text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-bold border border-green-100">Verified Buyer</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex text-yellow-400 gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                          ))}
                        </div>
                        <span className="text-xs text-gray-400">·</span>
                        <span className="text-xs text-gray-405">{new Date(rev.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 space-y-2 text-left">
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base leading-snug">{rev.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-650 leading-relaxed whitespace-pre-line max-h-[140px] md:max-h-[220px] overflow-y-auto pr-1 select-text">
                        {rev.body}
                      </p>
                    </div>
                  </div>

                  {/* Footer section: Thumbnails & Action button */}
                  <div className="mt-4 pt-4 border-t border-gray-105 space-y-4 text-left">
                    {/* Media grid of other customer images/videos to navigate */}
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Other Customer Media ({reviewMediaList.length})</p>
                      <div className="flex gap-2 overflow-x-auto pb-1 max-h-16 scrollbar-thin">
                        {reviewMediaList.map((m, index) => (
                          <button
                            key={m.globalIndex}
                            onClick={() => setActiveMediaIdx(m.globalIndex)}
                            className={`relative w-11 h-11 rounded-lg overflow-hidden border bg-gray-50 flex items-center justify-center p-0.5 transition-all flex-none ${
                              index === activeMediaIdx 
                                ? 'border-lime ring-2 ring-lime/20 scale-95 shadow-sm' 
                                : 'border-gray-200 hover:border-gray-400'
                            }`}
                          >
                            {m.type === 'image' ? (
                              <img src={m.src} alt="" className="w-full h-full object-cover rounded-md" />
                            ) : (
                              <div className="w-full h-full relative">
                                <video src={m.src} className="w-full h-full object-cover rounded-md" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-md">
                                  <span className="border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-white" />
                                </div>
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Small Product context with Add to Cart CTA */}
                    <div className="bg-gray-50 rounded-2xl p-3 flex items-center justify-between gap-3 border border-gray-100">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 bg-white rounded-xl overflow-hidden flex-none flex items-center justify-center p-1 border border-gray-100">
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-gray-900 truncate leading-snug">{product.name}</p>
                          <p className="text-[10px] text-gray-500 font-medium">${product.price}.00</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          handleAddToCart();
                          alert('Added to cart!');
                        }}
                        className="bg-gray-900 hover:bg-gray-800 text-white font-medium text-[11px] py-2 px-3 rounded-full transition-colors flex items-center gap-1 shadow-sm whitespace-nowrap"
                      >
                        <ShoppingCart className="w-3 h-3" /> Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
