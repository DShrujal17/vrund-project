import { useState, useEffect } from 'react';
import {
  LayoutDashboard, Pencil, Users, LogOut, Menu, X, Shield,
  ChevronRight, Package, Mail, Phone, MapPin, CreditCard, ShoppingBag, DollarSign, Calendar, Clock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth, type User } from '../context/AuthContext';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import AdminEditWebsite from './AdminEditWebsite';
import AdminProducts from './AdminProducts';
import { type StoredOrder } from '../components/CheckoutPage';

type AdminPage = 'dashboard' | 'edit' | 'products' | 'users';

const NAV = [
  { id: 'dashboard' as AdminPage, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'edit' as AdminPage, label: 'Edit Website', icon: Pencil },
  { id: 'products' as AdminPage, label: 'Products', icon: Package },
  { id: 'users' as AdminPage, label: 'Users', icon: Users },
];

export default function AdminApp() {
  const { allUsers } = useAuth();
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem('ap_admin_session') === 'true');
  const [page, setPage] = useState<AdminPage>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('ap_admin_session');
    setLoggedIn(false);
  };

  if (!loggedIn) return <AdminLogin onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || true) && (
          <motion.aside
            className={`fixed lg:relative inset-y-0 left-0 z-50 flex flex-col bg-[#0B1120] w-64 flex-none
              ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} transition-transform duration-300 ease-in-out`}
          >
            {/* Logo */}
            <div className="flex items-center justify-between h-16 px-6 border-b border-white/8">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Admin Panel</p>
                  <p className="text-[10px] text-white/40">AlphaPower</p>
                </div>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/50 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setPage(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    page === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-white/60 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <item.icon className="w-4 h-4 flex-none" />
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Bottom */}
            <div className="p-4 border-t border-white/8">
              <a
                href="/"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:bg-white/8 hover:text-white transition-all mb-1"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                Back to Store
              </a>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 flex-none">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div className="hidden lg:block">
            <h1 className="text-sm font-semibold text-gray-900">
              {NAV.find(n => n.id === page)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">A</div>
            <span className="text-sm font-medium text-gray-700 hidden sm:block">Admin</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            {page === 'dashboard' && (
              <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full">
                <AdminDashboard onEditWebsite={() => setPage('edit')} />
              </motion.div>
            )}
            {page === 'edit' && (
              <motion.div key="edit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full flex flex-col overflow-hidden">
                <AdminEditWebsite />
              </motion.div>
            )}
            {page === 'products' && (
              <motion.div key="products" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full flex flex-col overflow-hidden">
                <AdminProducts />
              </motion.div>
            )}
            {page === 'users' && (
              <motion.div key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full">
                <UsersPage users={allUsers} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function UsersPage({ users }: { users: User[] }) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [allOrders, setAllOrders] = useState<StoredOrder[]>([]);

  // Load orders from localStorage
  useEffect(() => {
    try {
      const orders = JSON.parse(localStorage.getItem('ap_order_history') || '[]');
      setAllOrders(orders);
    } catch {
      setAllOrders([]);
    }
  }, [selectedUser]);

  const saveOrders = (updatedOrders: StoredOrder[]) => {
    setAllOrders(updatedOrders);
    localStorage.setItem('ap_order_history', JSON.stringify(updatedOrders));
  };

  const updateOrderStatus = (orderId: string, newStatus: StoredOrder['status']) => {
    const updated = allOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    saveOrders(updated);
  };

  // Filter orders belonging to the selected user (matching userId or email)
  const userOrders = selectedUser 
    ? allOrders.filter(o => o.userId === selectedUser.id || (o.email && o.email.toLowerCase() === selectedUser.email.toLowerCase()))
    : [];

  // Calculate user spending metrics
  const totalSpent = userOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto font-sans relative">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Registered Users</h1>
        <p className="text-sm text-gray-500 mt-1">{users.length} registered account{users.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        {users.length === 0 ? (
          <div className="py-16 text-center">
            <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-400">No users yet</p>
            <p className="text-xs text-gray-300 mt-1">Users who register on the store will appear here</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <div className="col-span-5 sm:col-span-4">User</div>
              <div className="col-span-4 hidden sm:block">Email</div>
              <div className="col-span-4 sm:col-span-3">Phone</div>
              <div className="col-span-3 sm:col-span-1 text-right">Joined</div>
            </div>
            {[...users].reverse().map((u) => {
              return (
                <div 
                  key={u.id} 
                  onClick={() => setSelectedUser(u)}
                  className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-gray-50/80 transition-colors cursor-pointer"
                  title="Click to view details & orders"
                >
                  <div className="col-span-5 sm:col-span-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-none shadow-sm">
                      {u.avatar || u.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{u.name}</p>
                      <p className="text-xs text-gray-400 sm:hidden truncate">{u.email}</p>
                    </div>
                  </div>
                  <div className="col-span-4 hidden sm:block">
                    <p className="text-sm text-gray-600 truncate">{u.email}</p>
                  </div>
                  <div className="col-span-4 sm:col-span-3">
                    <p className="text-sm text-gray-500 truncate">{u.phone || '—'}</p>
                  </div>
                  <div className="col-span-3 sm:col-span-1 text-right">
                    <p className="text-xs text-gray-400">{new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* User Details Inspector Drawer/Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSelectedUser(null)}
            />

            {/* Panel */}
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }} 
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-3xl bg-white h-full shadow-2xl flex flex-col z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-150 bg-gray-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                    {selectedUser.avatar || selectedUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900 leading-tight">{selectedUser.name}</h2>
                    <p className="text-xs text-gray-400">User ID: {selectedUser.id}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedUser(null)}
                  className="p-2 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Stats cards */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
                    <ShoppingBag className="w-5 h-5 text-blue-600 mx-auto mb-1.5" />
                    <p className="text-xs text-gray-405 uppercase font-semibold tracking-wider">Total Orders</p>
                    <p className="text-lg font-bold text-gray-900 mt-0.5">{userOrders.length}</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
                    <DollarSign className="w-5 h-5 text-green-600 mx-auto mb-1.5" />
                    <p className="text-xs text-gray-405 uppercase font-semibold tracking-wider">Total Spent</p>
                    <p className="text-lg font-bold text-gray-900 mt-0.5">${totalSpent.toFixed(2)}</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
                    <Calendar className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
                    <p className="text-xs text-gray-405 uppercase font-semibold tracking-wider">Joined Date</p>
                    <p className="text-sm font-bold text-gray-900 mt-2">
                      {new Date(selectedUser.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>

                {/* Grid info split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50/50 p-5 border border-gray-100 rounded-2xl">
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Information</h3>
                    <div className="space-y-2 text-sm text-gray-700">
                      <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-gray-400 flex-none" /> <span className="truncate">{selectedUser.email}</span></div>
                      <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-400 flex-none" /> <span>{selectedUser.phone || 'Not provided'}</span></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Address Information</h3>
                    <div className="space-y-2 text-sm text-gray-700">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-none" /> 
                        <span className="leading-snug">{selectedUser.address || 'No saved address'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Orders List & Status update */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Order History ({userOrders.length})</h3>
                  {userOrders.length === 0 ? (
                    <div className="py-12 border border-dashed border-gray-200 rounded-2xl text-center">
                      <ShoppingBag className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm font-medium text-gray-400">This user hasn't placed any orders yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userOrders.map((order) => (
                        <div key={order.id} className="border border-gray-150 rounded-2xl overflow-hidden shadow-sm bg-white">
                          {/* Order Card Header */}
                          <div className="bg-gray-50/80 px-5 py-3 border-b border-gray-150 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-gray-900 text-sm">{order.id}</span>
                              <span className="text-gray-400">·</span>
                              <span className="text-gray-500">{new Date(order.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400 font-medium">Status:</span>
                              <select 
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value as StoredOrder['status'])}
                                className={`rounded-lg border px-2 py-1 text-xs font-semibold outline-none focus:ring-1 focus:ring-blue-500 bg-white ${
                                  order.status === 'Processing' ? 'text-blue-700 border-blue-200 bg-blue-50' :
                                  order.status === 'Shipped' ? 'text-orange-700 border-orange-200 bg-orange-50' :
                                  'text-green-700 border-green-200 bg-green-50'
                                }`}
                              >
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </div>
                          </div>

                          {/* Order Items */}
                          <div className="px-5 py-3 divide-y divide-gray-50">
                            {order.items.map((item) => (
                              <div key={item.id} className="py-2.5 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center p-1 border border-gray-100 flex-none overflow-hidden">
                                  <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-semibold text-gray-900 truncate">{item.name}</p>
                                  <p className="text-[10px] text-gray-400">{item.variant || 'Standard'} · Qty: {item.quantity}</p>
                                </div>
                                <p className="text-xs font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                              </div>
                            ))}
                          </div>

                          {/* Order Details Footer */}
                          <div className="px-5 py-4 bg-gray-50/20 border-t border-gray-100 text-xs grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5 text-gray-600">
                              <p className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-gray-400 flex-none" />
                                <span className="truncate" title={order.shippingAddress}>{order.shippingAddress}</span>
                              </p>
                              <p className="flex items-center gap-1.5">
                                <CreditCard className="w-3.5 h-3.5 text-gray-400 flex-none" />
                                <span>{order.cardNumber || 'Demo Card'} ({order.cardName || 'Name on Card'})</span>
                              </p>
                            </div>
                            <div className="space-y-1 text-right text-gray-500 font-medium">
                              <div className="flex justify-between md:justify-end md:gap-8"><span>Subtotal:</span><span className="text-gray-800">${order.subtotal.toFixed(2)}</span></div>
                              <div className="flex justify-between md:justify-end md:gap-8"><span>Shipping:</span><span className="text-gray-800">${order.shipping.toFixed(2)}</span></div>
                              <div className="flex justify-between md:justify-end md:gap-8 font-bold text-sm text-gray-900 mt-1 pt-1 border-t border-gray-100">
                                <span>Total:</span><span>${order.total.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
