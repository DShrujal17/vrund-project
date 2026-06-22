import { useState } from 'react';
import { X, Eye, EyeOff, User, Mail, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function UserAuthModal() {
  const { authOpen, authMode, closeAuth, login, register, openAuth } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isLogin = authMode === 'login';

  const reset = () => { setName(''); setEmail(''); setPassword(''); setError(''); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 400));

    if (isLogin) {
      const ok = login(email, password);
      if (!ok) setError('Invalid email or password.');
      else closeAuth();
    } else {
      if (name.trim().length < 2) { setError('Name must be at least 2 characters.'); setLoading(false); return; }
      if (password.length < 6) { setError('Password must be at least 6 characters.'); setLoading(false); return; }
      const ok = register(name.trim(), email, password);
      if (!ok) setError('An account with this email already exists.');
      else closeAuth();
    }
    setLoading(false);
  };

  const switchMode = (mode: 'login' | 'register') => {
    reset();
    openAuth(mode);
  };

  return (
    <AnimatePresence>
      {authOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="auth-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm"
            onClick={() => { closeAuth(); reset(); }}
          />

          {/* Modal */}
          <motion.div
            key="auth-modal"
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[81] flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-7 pt-7 pb-5">
                <div>
                  <h2 className="font-serif text-2xl text-gray-900">
                    {isLogin ? 'Welcome back' : 'Create account'}
                  </h2>
                  <p className="text-sm text-gray-400 mt-0.5">
                    {isLogin ? 'Sign in to your account' : 'Join AlphaPower'}
                  </p>
                </div>
                <button onClick={() => { closeAuth(); reset(); }} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Form */}
              <div className="px-7 pb-7">
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {!isLogin && (
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                        <input
                          type="text"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          placeholder="Your name"
                          required
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        required
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder={isLogin ? '••••••••' : 'Min. 6 characters'}
                        required
                        className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                      <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors">
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">
                      {error}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gray-900 text-white font-medium py-3.5 rounded-xl text-sm hover:bg-blue-600 transition-colors disabled:opacity-60 mt-1"
                  >
                    {loading ? '…' : isLogin ? 'Sign In' : 'Create Account'}
                  </button>
                </form>

                {/* Switch */}
                <p className="text-center text-xs text-gray-400 mt-5">
                  {isLogin ? "Don't have an account? " : 'Already have an account? '}
                  <button onClick={() => switchMode(isLogin ? 'register' : 'login')} className="text-blue-600 font-medium hover:underline">
                    {isLogin ? 'Create one' : 'Sign in'}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
