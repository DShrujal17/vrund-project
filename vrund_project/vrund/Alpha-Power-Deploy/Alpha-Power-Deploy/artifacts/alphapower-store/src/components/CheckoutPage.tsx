import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, CreditCard, Lock, ChevronDown, Package, MapPin, Truck, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart, type CartItem } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Footer from './Footer';

// ─── Order Storage ─────────────────────────────────────────────────────────────
export interface StoredOrder {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingMethod: string;
  shippingAddress: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
  userId?: string;
  customerName?: string;
  email?: string;
  cardName?: string;
  cardNumber?: string;
}

export function loadOrderHistory(): StoredOrder[] {
  try { return JSON.parse(localStorage.getItem('ap_order_history') || '[]'); }
  catch { return []; }
}

function saveOrder(order: StoredOrder) {
  const history = loadOrderHistory();
  localStorage.setItem('ap_order_history', JSON.stringify([order, ...history]));
}

function generateOrderId() {
  return 'AP-' + Math.floor(10000 + Math.random() * 90000);
}

// ─── Step types ───────────────────────────────────────────────────────────────
type Step = 'contact' | 'shipping' | 'payment' | 'processing' | 'confirmed';

const STEPS: { id: Step; label: string }[] = [
  { id: 'contact', label: 'Contact' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'payment', label: 'Payment' },
];

// ─── Step Indicator ────────────────────────────────────────────────────────────
function StepBar({ current }: { current: Step }) {
  const visibleSteps = STEPS;
  const idx = visibleSteps.findIndex(s => s.id === current);
  const clampedIdx = Math.min(idx, visibleSteps.length - 1);

  return (
    <div className="flex items-center gap-0 mb-8">
      {visibleSteps.map((s, i) => (
        <div key={s.id} className="flex items-center flex-1">
          <div className="flex items-center gap-2">
            <motion.div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-none transition-colors ${i < clampedIdx ? 'bg-lime text-white' : i === clampedIdx ? 'bg-forest-900 text-white' : 'bg-gray-200 text-gray-500'}`}
              animate={{ scale: i === clampedIdx ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
            >
              {i < clampedIdx ? <Check className="w-3.5 h-3.5" /> : i + 1}
            </motion.div>
            <span className={`text-xs font-medium hidden sm:inline ${i === clampedIdx ? 'text-forest-900' : i < clampedIdx ? 'text-lime' : 'text-gray-400'}`}>{s.label}</span>
          </div>
          {i < visibleSteps.length - 1 && (
            <motion.div
              className="flex-1 h-px mx-3"
              animate={{ backgroundColor: i < clampedIdx ? '#84cc16' : '#e5e7eb' }}
              transition={{ duration: 0.5 }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Shared field ──────────────────────────────────────────────────────────────
function Field({ label, placeholder, type = 'text', value, onChange, required = true }: {
  label: string; placeholder?: string; type?: string; value: string;
  onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}{required && <span className="text-red-400 ml-0.5">*</span>}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} required={required}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 transition-all bg-gray-50 focus:bg-white"
      />
    </div>
  );
}

// ─── Animated Credit Card ──────────────────────────────────────────────────────
function CreditCardPreview({ name, number, expiry, flipped }: { name: string; number: string; expiry: string; flipped: boolean }) {
  return (
    <div className="w-full max-w-sm mx-auto mb-6" style={{ perspective: 1000 }}>
      <motion.div
        className="relative w-full h-44"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ backfaceVisibility: 'hidden', background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)' }}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 41px)' }} />
          <div className="p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm" />
              <span className="text-white/60 text-xs font-medium tracking-widest">CREDIT</span>
            </div>
            <div>
              <p className="text-white font-mono text-lg tracking-widest mb-3">
                {number ? number.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim().padEnd(19, '·') : '·'.repeat(4) + ' ' + '·'.repeat(4) + ' ' + '·'.repeat(4) + ' ' + '·'.repeat(4)}
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider mb-0.5">Card Holder</p>
                  <p className="text-white text-sm font-medium truncate max-w-[160px]">{name || 'YOUR NAME'}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/40 text-[10px] uppercase tracking-wider mb-0.5">Expires</p>
                  <p className="text-white text-sm font-medium">{expiry || 'MM/YY'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)' }}>
          <div className="h-10 w-full bg-gray-800 mt-6" />
          <div className="px-6 mt-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-10 bg-white/10 rounded flex items-center justify-end px-4">
                <span className="text-white font-mono text-sm tracking-widest">···</span>
              </div>
              <span className="text-white/50 text-xs">CVV</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Processing Animation ──────────────────────────────────────────────────────
function ProcessingStep({ onDone }: { onDone: () => void }) {
  const [stageIdx, setStageIdx] = useState(0);
  const stages = [
    { label: 'Verifying card details', delay: 900 },
    { label: 'Processing payment', delay: 1300 },
    { label: 'Confirming your order', delay: 1000 },
  ];

  useEffect(() => {
    let totalDelay = 0;
    stages.forEach((stage, i) => {
      totalDelay += stage.delay;
      const t = setTimeout(() => setStageIdx(i + 1), totalDelay);
      return () => clearTimeout(t);
    });
    const done = setTimeout(onDone, totalDelay + 400);
    return () => clearTimeout(done);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-20">
      <div className="relative w-24 h-24 mb-10">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-gray-100"
          style={{ borderTopColor: '#84cc16' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-3 rounded-full bg-forest-900 flex items-center justify-center">
          <CreditCard className="w-8 h-8 text-white" />
        </div>
      </div>
      <h2 className="font-serif text-2xl text-gray-900 mb-8">Processing your order…</h2>
      <div className="space-y-4 w-full max-w-xs">
        {stages.map((stage, i) => (
          <motion.div
            key={stage.label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: i < stageIdx || stageIdx > i ? 1 : i === stageIdx ? 0.5 : 0.3, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="flex items-center gap-3"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-none transition-all duration-500 ${i < stageIdx ? 'bg-lime' : i === stageIdx ? 'bg-gray-200' : 'bg-gray-100'}`}>
              {i < stageIdx
                ? <Check className="w-3.5 h-3.5 text-white" />
                : i === stageIdx
                  ? <motion.div className="w-3 h-3 rounded-full bg-forest-900" animate={{ scale: [1, 0.6, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
                  : <div className="w-2 h-2 rounded-full bg-gray-300" />
              }
            </div>
            <span className={`text-sm transition-colors duration-300 ${i < stageIdx ? 'text-lime font-medium' : i === stageIdx ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
              {stage.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Confirmed Step ────────────────────────────────────────────────────────────
function ConfirmedStep({ orderId, items, subtotal, shipping, total, shippingMethod, onNavigate }: {
  orderId: string; items: CartItem[]; subtotal: number; shipping: number; total: number; shippingMethod: string;
  onNavigate?: (page: string) => void;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="max-w-lg mx-auto py-10">
      {/* Animated checkmark */}
      <div className="flex flex-col items-center mb-10">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }} className="w-24 h-24 rounded-full bg-lime/15 flex items-center justify-center mb-6">
          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 22, delay: 0.25 }}>
            <Check className="w-12 h-12 text-lime" strokeWidth={2.5} />
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="text-center">
          <h2 className="font-serif text-4xl text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-500 mb-1">Thank you! We'll email you a confirmation shortly.</p>
          <p className="text-sm font-mono font-semibold text-forest-900 bg-forest-50 px-4 py-2 rounded-full inline-block">{orderId}</p>
        </motion.div>
      </div>

      {/* Order summary card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 mb-6">
        <h3 className="font-serif text-xl text-gray-900 mb-4">Order Summary</h3>
        <div className="space-y-3 mb-4">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-50 rounded-xl overflow-hidden flex-none flex items-center justify-center p-1">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Shipping ({shippingMethod})</span><span className={shipping === 0 ? 'text-lime font-medium' : ''}>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
          <div className="flex justify-between font-semibold text-base border-t border-gray-100 pt-2 mt-2"><span>Total Charged</span><span>${total.toFixed(2)}</span></div>
        </div>
      </motion.div>

      {/* Info cards */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="grid grid-cols-3 gap-3 mb-8">
        {[
          { icon: Package, label: 'Processing', sub: 'Within 24hrs' },
          { icon: Truck, label: 'Ships in', sub: '2–3 business days' },
          { icon: ShieldCheck, label: 'Protected', sub: '30-day returns' },
        ].map(({ icon: Icon, label, sub }) => (
          <div key={label} className="bg-gray-50 rounded-2xl p-4 text-center border border-gray-100">
            <Icon className="w-5 h-5 text-forest-700 mx-auto mb-2" />
            <p className="text-xs font-semibold text-gray-900">{label}</p>
            <p className="text-[10px] text-gray-500">{sub}</p>
          </div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="flex flex-col sm:flex-row gap-3">
        <button onClick={() => onNavigate?.('home')} className="flex-1 flex items-center justify-center gap-2 bg-forest-900 text-white font-medium text-sm py-4 rounded-full hover:bg-forest-800 transition-colors">
          Back to Home
        </button>
        <button onClick={() => onNavigate?.('profile')} className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-700 font-medium text-sm py-4 rounded-full hover:bg-gray-50 transition-colors">
          View Order History
        </button>
      </motion.div>
    </motion.div>
  );
}

// ─── Main CheckoutPage ─────────────────────────────────────────────────────────
export default function CheckoutPage({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState<Step>('contact');

  // Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address1, setAddress1] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [state, setState] = useState('New York');
  const [country, setCountry] = useState('United States');
  const [shippingMethod, setShippingMethod] = useState('Standard');

  // Prefill details from logged in user
  useEffect(() => {
    if (user) {
      const parts = user.name.split(' ');
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setAddress1(user.address || '');
    }
  }, [user]);

  // Payment state
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardFlipped, setCardFlipped] = useState(false);

  // Order state
  const [confirmedOrder, setConfirmedOrder] = useState<StoredOrder | null>(null);

  const shippingOptions = [
    { id: 'Standard', label: 'Standard Shipping', sub: '5–7 business days', price: subtotal >= 65 ? 0 : 9.99 },
    { id: 'Express', label: 'Express Shipping', sub: '2–3 business days', price: 19.99 },
    { id: 'Overnight', label: 'Overnight', sub: 'Next business day', price: 34.99 },
  ];

  const selectedShipping = shippingOptions.find(s => s.id === shippingMethod)!;
  const shippingCost = selectedShipping.price;
  const total = subtotal + shippingCost;

  const formatCardNumber = (v: string) => {
    const raw = v.replace(/\D/g, '').slice(0, 16);
    return raw.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (v: string) => {
    const raw = v.replace(/\D/g, '').slice(0, 4);
    return raw.length >= 3 ? raw.slice(0, 2) + '/' + raw.slice(2) : raw;
  };

  const goNext = () => {
    const order: Step[] = ['contact', 'shipping', 'payment', 'processing', 'confirmed'];
    const idx = order.indexOf(step);
    if (idx < order.length - 1) setStep(order[idx + 1]);
  };

  const goBack = () => {
    const order: Step[] = ['contact', 'shipping', 'payment', 'processing', 'confirmed'];
    const idx = order.indexOf(step);
    if (idx > 0) setStep(order[idx - 1]);
    else onNavigate?.('cart');
  };

  const placeOrder = () => {
    const order: StoredOrder = {
      id: generateOrderId(),
      date: new Date().toISOString(),
      items: [...items],
      subtotal,
      shipping: shippingCost,
      total,
      shippingMethod: selectedShipping.label,
      shippingAddress: `${address1}, ${city}, ${state} ${zip}, ${country}`,
      status: 'Processing',
      userId: user?.id || 'guest',
      customerName: `${firstName} ${lastName}`.trim() || 'Guest Customer',
      email: email || 'guest@example.com',
      cardName: cardName || 'Demo Card',
      cardNumber: cardNumber ? cardNumber.replace(/\d(?=\d{4})/g, '*') : '**** **** **** 1234',
    };
    saveOrder(order);
    clearCart();
    setConfirmedOrder(order);
    setStep('processing');
  };

  const isProcessingOrConfirmed = step === 'processing' || step === 'confirmed';

  return (
    <div className="min-h-screen pt-[106px] bg-cream">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10">
        {!isProcessingOrConfirmed && (
          <button onClick={goBack} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            {step === 'contact' ? 'Back to Cart' : 'Back'}
          </button>
        )}

        <AnimatePresence mode="wait">
          {step === 'processing' && confirmedOrder && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProcessingStep onDone={() => setStep('confirmed')} />
            </motion.div>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <motion.div key="confirmed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ConfirmedStep
                orderId={confirmedOrder.id}
                items={confirmedOrder.items}
                subtotal={confirmedOrder.subtotal}
                shipping={confirmedOrder.shipping}
                total={confirmedOrder.total}
                shippingMethod={selectedShipping.label}
                onNavigate={onNavigate}
              />
            </motion.div>
          )}

          {!isProcessingOrConfirmed && (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col lg:flex-row gap-10">
              <div className="flex-1">
                <StepBar current={step} />

                <AnimatePresence mode="wait">
                  {/* ── Contact ── */}
                  {step === 'contact' && (
                    <motion.div key="contact" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.28 }}>
                      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                        <h2 className="font-serif text-2xl text-gray-900 mb-6">Contact Information</h2>
                        <div className="space-y-4">
                          <div className="flex gap-4">
                            <Field label="First Name" placeholder="John" value={firstName} onChange={setFirstName} />
                            <Field label="Last Name" placeholder="Doe" value={lastName} onChange={setLastName} />
                          </div>
                          <Field label="Email Address" placeholder="john@example.com" type="email" value={email} onChange={setEmail} />
                          <Field label="Phone Number" placeholder="+1 (555) 000-0000" type="tel" value={phone} onChange={setPhone} required={false} />
                          <label className="flex items-center gap-3 cursor-pointer mt-2">
                            <input type="checkbox" defaultChecked className="w-4 h-4 accent-lime rounded" />
                            <span className="text-sm text-gray-600">Email me with exclusive offers and updates</span>
                          </label>
                        </div>
                        <button onClick={goNext} disabled={!firstName || !email} className="mt-8 w-full flex items-center justify-center gap-2 bg-forest-900 text-white font-medium text-sm py-4 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                          Continue to Shipping <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ── Shipping ── */}
                  {step === 'shipping' && (
                    <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.28 }}>
                      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                        <h2 className="font-serif text-2xl text-gray-900 mb-6">Shipping Address</h2>
                        <div className="space-y-4">
                          <Field label="Address Line 1" placeholder="123 Main Street" value={address1} onChange={setAddress1} />
                          <div className="flex gap-4">
                            <Field label="City" placeholder="New York" value={city} onChange={setCity} />
                            <Field label="ZIP / Postal Code" placeholder="10001" value={zip} onChange={setZip} />
                          </div>
                          <div className="flex gap-4">
                            <div className="flex-1">
                              <label className="block text-xs font-medium text-gray-600 mb-1.5">State</label>
                              <div className="relative">
                                <select value={state} onChange={e => setState(e.target.value)} className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-forest-400 bg-gray-50 focus:bg-white">
                                  {['New York', 'California', 'Texas', 'Florida', 'Other'].map(o => <option key={o}>{o}</option>)}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                              </div>
                            </div>
                            <div className="flex-1">
                              <label className="block text-xs font-medium text-gray-600 mb-1.5">Country</label>
                              <div className="relative">
                                <select value={country} onChange={e => setCountry(e.target.value)} className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-forest-400 bg-gray-50 focus:bg-white">
                                  {['United States', 'Canada', 'United Kingdom', 'Australia'].map(o => <option key={o}>{o}</option>)}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-700 mb-3">Shipping Method</p>
                            <div className="space-y-2">
                              {shippingOptions.map(opt => (
                                <label key={opt.id} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${shippingMethod === opt.id ? 'border-forest-900 bg-forest-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                  <input type="radio" name="shipping" checked={shippingMethod === opt.id} onChange={() => setShippingMethod(opt.id)} className="accent-forest-900" />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900">{opt.label}</p>
                                    <p className="text-xs text-gray-500">{opt.sub}</p>
                                  </div>
                                  <span className={`text-sm font-semibold ${opt.price === 0 ? 'text-lime' : 'text-gray-900'}`}>
                                    {opt.price === 0 ? 'Free' : `$${opt.price.toFixed(2)}`}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                        <button onClick={goNext} disabled={!address1 || !city || !zip} className="mt-8 w-full flex items-center justify-center gap-2 bg-forest-900 text-white font-medium text-sm py-4 rounded-full hover:bg-forest-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                          Continue to Payment <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ── Payment ── */}
                  {step === 'payment' && (
                    <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.28 }}>
                      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                        <h2 className="font-serif text-2xl text-gray-900 mb-2">Payment</h2>
                        <div className="flex items-center gap-2 mb-6">
                          <Lock className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-xs text-gray-400">All transactions are secure and encrypted</span>
                        </div>

                        <CreditCardPreview name={cardName} number={cardNumber} expiry={cardExpiry} flipped={cardFlipped} />

                        <div className="border border-gray-200 rounded-2xl overflow-hidden mb-5">
                          <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-900">Credit / Debit Card</span>
                            <div className="flex gap-2">
                              {['VISA', 'MC', 'AMEX'].map(c => <span key={c} className="text-[10px] font-bold text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded">{c}</span>)}
                            </div>
                          </div>
                          <div className="p-5 space-y-4">
                            <Field label="Name on Card" placeholder="John Doe" value={cardName} onChange={setCardName} />
                            <div className="relative">
                              <Field label="Card Number" placeholder="1234 5678 9012 3456" value={cardNumber} onChange={v => setCardNumber(formatCardNumber(v))} />
                              <CreditCard className="absolute right-4 bottom-3.5 w-5 h-5 text-gray-300" />
                            </div>
                            <div className="flex gap-4">
                              <Field label="Expiry Date" placeholder="MM/YY" value={cardExpiry} onChange={v => setCardExpiry(formatExpiry(v))} />
                              <div className="flex-1">
                                <label className="block text-xs font-medium text-gray-600 mb-1.5">Security Code <span className="text-red-400">*</span></label>
                                <input
                                  type="text" maxLength={4} placeholder="CVV" value={cvv}
                                  onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                  onFocus={() => setCardFlipped(true)}
                                  onBlur={() => setCardFlipped(false)}
                                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-100 bg-gray-50 focus:bg-white transition-all"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 mb-5">
                          {['PayPal', 'Apple Pay', 'Google Pay'].map(m => (
                            <button key={m} className="w-full border border-gray-200 rounded-xl py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors">
                              Pay with {m}
                            </button>
                          ))}
                        </div>

                        <motion.button
                          onClick={placeOrder}
                          disabled={!cardName || cardNumber.replace(/\s/g, '').length < 1 || !cardExpiry || cvv.length < 1}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full flex items-center justify-center gap-2 bg-lime text-white font-semibold text-sm py-4 rounded-full hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Lock className="w-4 h-4" /> Place Order · ${total.toFixed(2)}
                        </motion.button>

                        <p className="text-center text-xs text-gray-400 mt-3">
                          By placing your order you agree to our <span className="underline cursor-pointer">Terms of Service</span>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Order summary sidebar */}
              <div className="lg:w-[360px] flex-none">
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm sticky top-[120px]">
                  <h3 className="font-serif text-xl text-gray-900 mb-4">Order Summary</h3>
                  <div className="space-y-3 mb-4">
                    {items.map(item => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="relative w-14 h-14 bg-gray-50 rounded-xl overflow-hidden flex-none flex items-center justify-center p-1">
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center">{item.quantity}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        </div>
                        <p className="text-sm font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Shipping <span className="text-xs">({selectedShipping.label})</span></span>
                      <span className={shippingCost === 0 ? 'text-lime font-medium' : ''}>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-base border-t border-gray-100 pt-2 mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 bg-gray-50 rounded-xl px-4 py-3">
                    <ShieldCheck className="w-4 h-4 text-lime flex-none" />
                    <span>30-day hassle-free returns. Your purchase is protected.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {!isProcessingOrConfirmed && <Footer onNavigate={onNavigate} />}
    </div>
  );
}
