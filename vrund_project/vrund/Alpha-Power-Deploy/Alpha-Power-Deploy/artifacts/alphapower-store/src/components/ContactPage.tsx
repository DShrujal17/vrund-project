import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Check, ArrowRight, Search } from 'lucide-react';
import Footer from './Footer';
import { useContent } from '../context/ContentContext';
import EditableText from './EditableText';
import { loadOrderHistory, type StoredOrder } from './CheckoutPage';

function OrderTracker() {
  const [orderIdInput, setOrderIdInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<StoredOrder | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleTrack = () => {
    if (!orderIdInput.trim()) return;
    const history = loadOrderHistory();
    const found = history.find(o => o.id.toLowerCase() === orderIdInput.trim().toLowerCase());
    if (found) {
      setSearchedOrder(found);
      setErrorMsg('');
    } else {
      setSearchedOrder(null);
      setErrorMsg('Order not found. Please verify the ID (e.g. AP-12345)');
    }
  };

  const getStatusStep = (status: StoredOrder['status']) => {
    switch (status) {
      case 'Processing': return 1;
      case 'Shipped': return 2;
      case 'Delivered': return 3;
      default: return 1;
    }
  };

  const currentStep = searchedOrder ? getStatusStep(searchedOrder.status) : 0;

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
      <h3 className="font-serif text-xl text-gray-900">Track My Order</h3>
      <p className="text-xs text-gray-500">Enter your order number to track your package real-time.</p>
      
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="e.g. AP-12345"
          value={orderIdInput}
          onChange={e => setOrderIdInput(e.target.value)}
          className="flex-1 min-w-0 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-forest-400"
        />
        <button
          onClick={handleTrack}
          className="bg-forest-900 text-white rounded-xl px-4 py-2 hover:bg-forest-800 transition-colors flex items-center justify-center flex-none"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {errorMsg && <p className="text-xs text-red-500">{errorMsg}</p>}

      {searchedOrder && (
        <div className="border-t border-gray-100 pt-4 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-500">Status: <strong className="text-gray-900">{searchedOrder.status}</strong></span>
            <span className="text-gray-400 font-mono">{new Date(searchedOrder.date).toLocaleDateString()}</span>
          </div>

          {/* Stepper */}
          <div className="relative flex items-center justify-between pt-2 px-1">
            {/* Progress line */}
            <div className="absolute left-6 right-6 top-[14px] h-[3px] bg-gray-100 -z-10" />
            <div 
              className="absolute left-6 top-[14px] h-[3px] bg-lime transition-all duration-500 -z-10" 
              style={{ width: `${currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%'}` }}
            />

            {/* Step 1 */}
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border-2 bg-white z-10 transition-all ${
                currentStep >= 1 ? 'border-lime text-lime' : 'border-gray-200 text-gray-300'
              }`}>
                {currentStep > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
              </div>
              <span className="text-[10px] font-medium text-gray-500 mt-1">Processing</span>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border-2 bg-white z-10 transition-all ${
                currentStep >= 2 ? 'border-lime text-lime' : 'border-gray-200 text-gray-300'
              }`}>
                {currentStep > 2 ? <Check className="w-3.5 h-3.5" /> : '2'}
              </div>
              <span className="text-[10px] font-medium text-gray-500 mt-1">Shipped</span>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border-2 bg-white z-10 transition-all ${
                currentStep >= 3 ? 'border-lime text-lime' : 'border-gray-200 text-gray-300'
              }`}>
                3
              </div>
              <span className="text-[10px] font-medium text-gray-500 mt-1">Delivered</span>
            </div>
          </div>

          {/* Details */}
          <div className="bg-gray-50 rounded-xl p-3 text-xs space-y-2">
            <div>
              <span className="text-gray-400 block uppercase tracking-wider text-[9px] font-semibold">Shipping Address</span>
              <span className="text-gray-700 font-medium">{searchedOrder.shippingAddress}</span>
            </div>
            <div>
              <span className="text-gray-400 block uppercase tracking-wider text-[9px] font-semibold">Items</span>
              <div className="divide-y divide-gray-100 max-h-24 overflow-y-auto pr-1">
                {searchedOrder.items.map(item => (
                  <div key={item.id} className="py-1 flex justify-between">
                    <span className="text-gray-700 truncate max-w-[160px]">{item.name}</span>
                    <span className="text-gray-400">x{item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-1 border-t border-gray-100 flex justify-between font-semibold">
              <span className="text-gray-700 font-medium">Total</span>
              <span className="text-gray-900">${searchedOrder.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const contactFields = [
  { Icon: Mail, title: 'Email Us', detailField: 'email', subField: 'emailSub' },
  { Icon: Phone, title: 'Call Us', detailField: 'phone', subField: 'phoneSub' },
  { Icon: MapPin, title: 'Our HQ', detailField: 'address', subField: 'addressSub' },
  { Icon: Clock, title: 'Business Hours', detailField: 'hours', subField: 'hoursSub' },
] as const;

export default function ContactPage({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [subject, setSubject] = useState('General Enquiry');
  const { content } = useContent();
  const cp = content.contactPage;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-forest-900 pt-[170px] pb-16 px-6 text-center">
        <p className="text-xs tracking-[0.3em] text-white/50 mb-4">
          <EditableText section="contactPage" field="heroEyebrow">{cp.heroEyebrow}</EditableText>
        </p>
        <h1 className="font-serif text-5xl text-white mb-4">
          <EditableText section="contactPage" field="heroHeading">{cp.heroHeading}</EditableText>
        </h1>
        <p className="text-white/60 max-w-md mx-auto text-sm">
          <EditableText section="contactPage" field="heroSub" multiline>{cp.heroSub}</EditableText>
        </p>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {contactFields.map(({ Icon, title, detailField, subField }) => (
            <div key={title} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm text-center">
              <div className="w-10 h-10 rounded-full bg-forest-50 flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-forest-700" />
              </div>
              <p className="text-xs font-semibold text-gray-500 mb-1">{title}</p>
              <p className="text-sm font-medium text-gray-900 leading-snug">
                <EditableText section="contactPage" field={detailField}>{cp[detailField]}</EditableText>
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                <EditableText section="contactPage" field={subField}>{cp[subField]}</EditableText>
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-sm">
              <h2 className="font-serif text-3xl text-gray-900 mb-6">Send a Message</h2>

              {submitted ? (
                <div className="py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-lime/20 flex items-center justify-center mx-auto mb-5">
                    <Check className="w-8 h-8 text-lime" />
                  </div>
                  <h3 className="font-serif text-2xl text-gray-900 mb-3">Message Received!</h3>
                  <p className="text-gray-500 text-sm max-w-xs mx-auto">We'll get back to you within 2 business hours. Keep an eye on your inbox.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">First Name</label>
                      <input type="text" required placeholder="John" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Last Name</label>
                      <input type="text" required placeholder="Doe" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Email</label>
                    <input type="email" required placeholder="john@example.com" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Subject</label>
                    <div className="flex flex-wrap gap-2">
                      {['General Enquiry', 'Order Issue', 'Product Question', 'Returns', 'Wholesale'].map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSubject(s)}
                          className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${subject === s ? 'bg-forest-900 text-white border-forest-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all resize-none"
                    />
                  </div>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-forest-900 text-white font-medium text-sm py-4 rounded-full hover:bg-forest-800 transition-colors">
                    Send Message <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:w-[340px] flex-none space-y-5">
            <OrderTracker />
            <div className="bg-forest-900 rounded-3xl p-8">
              <h3 className="font-serif text-2xl text-white mb-4">Live Chat</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">Chat with a team member right now — available Mon–Fri 9am to 6pm EST.</p>
              <button className="w-full bg-lime text-white font-medium text-sm py-3.5 rounded-full hover:opacity-90 transition-opacity">
                Start Chat
              </button>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-gray-100">
              <h3 className="font-serif text-xl text-gray-900 mb-4">Before you write…</h3>
              <p className="text-sm text-gray-500 mb-4">You might find your answer faster in our FAQ section.</p>
              <button
                onClick={() => onNavigate?.('faq')}
                className="text-sm font-medium text-forest-900 hover:text-lime transition-colors flex items-center gap-1"
              >
                Visit FAQ <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
