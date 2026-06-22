import { useState } from 'react';
import { ArrowLeft, Package, Heart, Settings, ShoppingBag, ChevronRight, Clock, Truck, CheckCircle2, RotateCcw, Copy } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { loadOrderHistory, type StoredOrder } from './CheckoutPage';

type Tab = 'overview' | 'orders' | 'wishlist';

const statusConfig: Record<StoredOrder['status'], { icon: React.ElementType; color: string; bg: string }> = {
  Processing: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  Shipped: { icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
  Delivered: { icon: CheckCircle2, color: 'text-lime', bg: 'bg-lime/10' },
};

function OrderCard({ order, onNavigate }: { order: StoredOrder; onNavigate?: (page: string, id?: number) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const cfg = statusConfig[order.status];
  const StatusIcon = cfg.icon;

  const handleCopyCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTrackOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate?.('contact');
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button onClick={() => setExpanded(e => !e)} className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-gray-50 transition-colors">
        <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-none`}>
          <StatusIcon className={`w-5 h-5 ${cfg.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-sm font-semibold text-gray-900">{order.id}</span>
            <button 
              type="button"
              onClick={handleCopyCode}
              className="text-[10px] bg-gray-100 hover:bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full transition-all flex items-center gap-1 font-semibold border border-transparent hover:border-gray-200"
              title="Copy Order ID to clipboard"
            >
              <Copy className="w-2.5 h-2.5" />
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>{order.status}</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            {new Date(order.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} · {order.items.length} item{order.items.length !== 1 ? 's' : ''} · <span className="font-medium text-gray-700">${order.total.toFixed(2)}</span>
          </p>
        </div>
        <ChevronRight className={`w-4 h-4 text-gray-400 flex-none transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`} />
      </button>

      {expanded && (
        <div className="border-t border-gray-50 px-5 pb-5 pt-4">
          <div className="space-y-3 mb-4">
            {order.items.map(item => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="w-11 h-11 bg-gray-50 rounded-xl overflow-hidden flex-none flex items-center justify-center p-1">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                  <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1.5">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-500"><span>Shipping ({order.shippingMethod})</span><span>{order.shipping === 0 ? 'Free' : `$${order.shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between font-semibold text-gray-900 border-t border-gray-200 pt-2 mt-1"><span>Total</span><span>${order.total.toFixed(2)}</span></div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
            {order.shippingAddress ? (
              <p className="text-xs text-gray-400 flex items-start gap-1.5 min-w-[200px]">
                <Truck className="w-3.5 h-3.5 mt-0.5 flex-none" />
                <span>Ships to: {order.shippingAddress}</span>
              </p>
            ) : (
              <div />
            )}
            
            <button
              type="button"
              onClick={handleTrackOrder}
              className="inline-flex items-center gap-1.5 bg-gray-900 hover:bg-gray-800 active:scale-[0.97] text-white text-xs font-semibold px-4.5 py-2.5 rounded-full shadow-sm hover:shadow transition-all"
            >
              <Truck className="w-3.5 h-3.5" />
              Track My Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function UserProfilePage({ onNavigate }: { onNavigate?: (page: string, id?: number) => void }) {
  const { user, logout, toggleWishlist } = useAuth();
  const { products } = useProducts();
  const { addItem } = useCart();
  const [tab, setTab] = useState<Tab>('overview');

  if (!user) {
    return (
      <div className="min-h-screen bg-cream pt-[106px] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Please sign in to view your profile</p>
          <button onClick={() => onNavigate?.('home')} className="bg-gray-900 text-white px-6 py-3 rounded-full text-sm font-medium">Go Home</button>
        </div>
      </div>
    );
  }

  const allOrders = loadOrderHistory();
  const orders = allOrders.filter(o => o.userId === user.id || (o.email && o.email.toLowerCase() === user.email.toLowerCase()));
  const lovedProducts = products.filter(p => user.wishlist?.includes(p.id));

  const quickCards = [
    { icon: Package, label: 'My Orders', desc: `${orders.length} order${orders.length !== 1 ? 's' : ''}`, color: 'bg-blue-50 text-blue-600', action: () => setTab('orders') },
    { icon: Heart, label: 'Wishlist', desc: `${lovedProducts.length} saved item${lovedProducts.length !== 1 ? 's' : ''}`, color: 'bg-pink-50 text-pink-600', action: () => setTab('wishlist') },
    { icon: ShoppingBag, label: 'Shop', desc: 'Browse all products', color: 'bg-amber-50 text-amber-600', action: () => onNavigate?.('shop') },
    { icon: Settings, label: 'Settings', desc: 'Account preferences', color: 'bg-gray-100 text-gray-600', action: () => onNavigate?.('settings') },
  ];

  return (
    <div className="min-h-screen bg-cream pt-[106px]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <button onClick={() => onNavigate?.('home')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        {/* Profile card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="bg-white rounded-3xl border border-gray-100 p-8 mb-4 shadow-sm">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xl font-bold flex-none">
              {user.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-serif text-2xl text-gray-900">{user.name}</h1>
              <p className="text-sm text-gray-400 truncate">{user.email}</p>
              <p className="text-xs text-gray-300 mt-1">Member since {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
          {(user.phone || user.address) && (
            <div className="mt-6 pt-5 border-t border-gray-50 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {user.phone && <div><p className="text-xs text-gray-400 mb-0.5">Phone</p><p className="text-sm text-gray-700">{user.phone}</p></div>}
              {user.address && <div><p className="text-xs text-gray-400 mb-0.5">Address</p><p className="text-sm text-gray-700">{user.address}</p></div>}
            </div>
          )}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {([['overview', 'Overview'], ['orders', `Orders (${orders.length})`], ['wishlist', `Wishlist (${lovedProducts.length})`]] as [Tab, string][]).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${tab === id ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-400'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {tab === 'overview' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {quickCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.button key={card.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.4 }} onClick={card.action} className="bg-white rounded-2xl border border-gray-100 p-5 text-left hover:shadow-md transition-all hover:-translate-y-0.5 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center mb-3`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 mb-0.5">{card.label}</p>
                    <p className="text-xs text-gray-400">{card.desc}</p>
                  </motion.button>
                );
              })}
            </div>
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} onClick={() => { logout(); onNavigate?.('home'); }} className="w-full py-3.5 rounded-2xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
              Sign Out
            </motion.button>
          </motion.div>
        )}

        {/* Orders tab */}
        {tab === 'orders' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {orders.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm py-16 text-center">
                <RotateCcw className="w-10 h-10 text-gray-200 mx-auto mb-4" />
                <h3 className="font-serif text-xl text-gray-400 mb-2">No orders yet</h3>
                <p className="text-sm text-gray-400 mb-6">Your order history will appear here after you check out.</p>
                <button onClick={() => onNavigate?.('shop')} className="inline-flex items-center gap-2 bg-forest-900 text-white font-medium text-sm px-6 py-3 rounded-full hover:bg-forest-800 transition-colors">
                  Start Shopping <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map(order => <OrderCard key={order.id} order={order} onNavigate={onNavigate} />)}
              </div>
            )}
          </motion.div>
        )}

        {/* Wishlist tab */}
        {tab === 'wishlist' && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {lovedProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm py-16 text-center">
                <Heart className="w-10 h-10 text-gray-200 mx-auto mb-4" />
                <h3 className="font-serif text-xl text-gray-400 mb-2">No saved items</h3>
                <p className="text-sm text-gray-400 mb-6">Explore our products and tap the heart icon to save them here.</p>
                <button onClick={() => onNavigate?.('shop')} className="inline-flex items-center gap-2 bg-forest-900 text-white font-medium text-sm px-6 py-3 rounded-full hover:bg-forest-800 transition-colors">
                  Start Shopping <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lovedProducts.map(p => (
                  <div key={p.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 items-center shadow-sm">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden flex-none flex items-center justify-center p-1 border border-gray-100 cursor-pointer" onClick={() => onNavigate?.('product', p.id)}>
                      <img src={p.image} alt={p.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-gray-400 uppercase font-semibold leading-none">{p.category}</p>
                      <h4 className="text-xs font-semibold text-gray-900 truncate hover:text-forest-700 cursor-pointer mt-1" onClick={() => onNavigate?.('product', p.id)}>{p.name}</h4>
                      <p className="text-xs font-bold text-gray-900 mt-0.5">${p.price.toFixed(2)}</p>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => {
                            addItem({ id: p.id, name: p.name, price: p.price, image: p.image });
                          }}
                          className="bg-gray-900 hover:bg-forest-900 text-white px-3 py-1 rounded-full text-[10px] font-semibold transition-colors flex items-center gap-1 leading-none"
                        >
                          <ShoppingBag className="w-3 h-3" /> Add to Cart
                        </button>
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          className="text-gray-450 hover:text-red-500 py-1 text-[10px] font-medium transition-colors leading-none"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
