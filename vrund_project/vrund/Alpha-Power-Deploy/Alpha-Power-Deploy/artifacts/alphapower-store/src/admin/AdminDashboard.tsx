import { Users, Package, LayoutDashboard, TrendingUp, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const TOTAL_PRODUCTS = 20;
const EDITABLE_SECTIONS = 8;

export default function AdminDashboard({ onEditWebsite }: { onEditWebsite: () => void }) {
  const { allUsers } = useAuth();

  const lastEdit = localStorage.getItem('ap_content_updated') || 'Never';

  const stats = [
    { icon: Users, label: 'Registered Users', value: allUsers.length, sub: 'In local storage', color: 'bg-blue-50 text-blue-600', border: 'border-blue-100' },
    { icon: Package, label: 'Total Products', value: TOTAL_PRODUCTS, sub: 'Across all categories', color: 'bg-violet-50 text-violet-600', border: 'border-violet-100' },
    { icon: LayoutDashboard, label: 'Editable Sections', value: EDITABLE_SECTIONS, sub: 'Via Edit Website', color: 'bg-amber-50 text-amber-600', border: 'border-amber-100' },
    { icon: TrendingUp, label: 'Categories', value: 5, sub: 'Hair, Grooming, Vitamins…', color: 'bg-green-50 text-green-600', border: 'border-green-100' },
  ];

  const recentUsers = allUsers.slice(-5).reverse();

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your AlphaPower store</p>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            className={`bg-white rounded-2xl border ${s.border} p-5`}
          >
            <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="w-4.5 h-4.5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs font-medium text-gray-700 mt-0.5">{s.label}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }} className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-2.5">
            <button
              onClick={onEditWebsite}
              className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-gray-900 text-white hover:bg-blue-600 transition-colors text-left group"
            >
              <LayoutDashboard className="w-4 h-4 flex-none" />
              <div>
                <p className="text-sm font-medium">Edit Website Content</p>
                <p className="text-xs text-white/50">Change text, images & sections</p>
              </div>
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-left border border-gray-100"
            >
              <ExternalLink className="w-4 h-4 flex-none text-gray-500" />
              <div>
                <p className="text-sm font-medium text-gray-900">Open Live Store</p>
                <p className="text-xs text-gray-400">Preview as a customer</p>
              </div>
            </a>
          </div>

          {/* Last edit */}
          <div className="mt-5 pt-4 border-t border-gray-50 flex items-center gap-2 text-xs text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            Last content edit: <span className="text-gray-600 font-medium">{lastEdit}</span>
          </div>
        </motion.div>

        {/* Recent users */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4 }} className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Recent Users</h2>
          {recentUsers.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-8 h-8 text-gray-200 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No users registered yet</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentUsers.map((u) => (
                <div key={u.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-none">
                    {u.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{u.name}</p>
                    <p className="text-xs text-gray-400 truncate">{u.email}</p>
                  </div>
                  <p className="text-[10px] text-gray-300 flex-none">{new Date(u.createdAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
