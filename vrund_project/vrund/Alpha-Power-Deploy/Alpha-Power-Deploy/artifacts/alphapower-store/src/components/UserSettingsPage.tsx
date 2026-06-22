import { useState } from 'react';
import { ArrowLeft, User, Mail, Phone, MapPin, Lock, Bell, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function UserSettingsPage({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const { user, updateUser, logout } = useAuth();
  const [saved, setSaved] = useState(false);
  const [pwSaved, setPwSaved] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    address: user?.address ?? '',
  });

  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [notif, setNotif] = useState(user?.notifications ?? { email: true, sms: false, promotions: true });

  if (!user) {
    return (
      <div className="min-h-screen bg-cream pt-[106px] flex items-center justify-center">
        <p className="text-gray-500">Please sign in to access settings.</p>
      </div>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) { setError('Name must be at least 2 characters.'); return; }
    updateUser({ name: form.name, email: form.email, phone: form.phone, address: form.address });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (pw.current !== user.password) { setError('Current password is incorrect.'); return; }
    if (pw.next.length < 6) { setError('New password must be at least 6 characters.'); return; }
    if (pw.next !== pw.confirm) { setError('Passwords do not match.'); return; }
    updateUser({ password: pw.next });
    setPw({ current: '', next: '', confirm: '' });
    setPwSaved(true);
    setTimeout(() => setPwSaved(false), 2500);
  };

  const toggleNotif = (key: keyof typeof notif) => {
    const updated = { ...notif, [key]: !notif[key] };
    setNotif(updated);
    updateUser({ notifications: updated });
  };

  const Field = ({ icon: Icon, label, value, onChange, type = 'text' }: {
    icon: typeof User; label: string; value: string; onChange: (v: string) => void; type?: string;
  }) => (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1.5">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream pt-[106px]">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
        <button onClick={() => onNavigate?.('profile')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Profile
        </button>

        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-3xl text-gray-900 mb-8">
          Account Settings
        </motion.h1>

        {/* Profile info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-2xl border border-gray-100 p-6 mb-5 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-5">Personal Information</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <Field icon={User} label="Full Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} />
            <Field icon={Mail} label="Email Address" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} type="email" />
            <Field icon={Phone} label="Phone Number" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} />
            <Field icon={MapPin} label="Address" value={form.address} onChange={v => setForm(f => ({ ...f, address: v }))} />

            {error && <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

            <button type="submit" className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${saved ? 'bg-green-600 text-white' : 'bg-gray-900 text-white hover:bg-blue-600'}`}>
              {saved ? <><Check className="w-4 h-4" /> Saved!</> : 'Save Changes'}
            </button>
          </form>
        </motion.div>

        {/* Password */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl border border-gray-100 p-6 mb-5 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-5">Change Password</h2>
          <form onSubmit={handleSavePassword} className="space-y-4">
            {[
              { label: 'Current Password', val: pw.current, key: 'current' as const },
              { label: 'New Password', val: pw.next, key: 'next' as const },
              { label: 'Confirm New Password', val: pw.confirm, key: 'confirm' as const },
            ].map(({ label, val, key }) => (
              <div key={key}>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">{label}</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input
                    type="password"
                    value={val}
                    onChange={e => setPw(p => ({ ...p, [key]: e.target.value }))}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </div>
              </div>
            ))}
            <button type="submit" className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${pwSaved ? 'bg-green-600 text-white' : 'bg-gray-900 text-white hover:bg-blue-600'}`}>
              {pwSaved ? <><Check className="w-4 h-4" /> Password updated!</> : 'Update Password'}
            </button>
          </form>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl border border-gray-100 p-6 mb-5 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-5 flex items-center gap-2">
            <Bell className="w-4 h-4 text-gray-400" />
            Notifications
          </h2>
          <div className="space-y-3">
            {[
              { key: 'email' as const, label: 'Email notifications', desc: 'Order updates, shipping info' },
              { key: 'sms' as const, label: 'SMS notifications', desc: 'Text alerts for your orders' },
              { key: 'promotions' as const, label: 'Promotions & offers', desc: 'Discounts and new product launches' },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
                <button
                  onClick={() => toggleNotif(key)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${notif[key] ? 'bg-blue-600' : 'bg-gray-200'}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${notif[key] ? 'translate-x-5' : ''}`} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Danger zone */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-red-100 p-6 shadow-sm">
          <h2 className="font-semibold text-red-600 mb-4">Sign Out</h2>
          <p className="text-sm text-gray-500 mb-4">You will be signed out from this device.</p>
          <button onClick={() => { logout(); onNavigate?.('home'); }} className="px-5 py-2.5 rounded-xl border border-red-200 text-red-500 text-sm font-medium hover:bg-red-50 transition-colors">
            Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  );
}
