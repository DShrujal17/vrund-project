import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  address: string;
  avatar: string;
  createdAt: string;
  notifications: { email: boolean; sms: boolean; promotions: boolean };
  wishlist?: number[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  allUsers: User[];
  authOpen: boolean;
  authMode: 'login' | 'register';
  openAuth: (mode?: 'login' | 'register') => void;
  closeAuth: () => void;
  toggleWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USERS_KEY = 'ap_users';
const SESSION_KEY = 'ap_session';

function loadUsers(): User[] {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); } catch { return []; }
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession(): User | null {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; }
}

function initials(name: string) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(loadUsers);
  const [user, setUser] = useState<User | null>(loadSession);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    saveUsers(users);
  }, [users]);

  const login = (email: string, password: string): boolean => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return false;
    setUser(found);
    return true;
  };

  const register = (name: string, email: string, password: string): boolean => {
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) return false;
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password,
      phone: '',
      address: '',
      avatar: initials(name),
      createdAt: new Date().toISOString(),
      notifications: { email: true, sms: false, promotions: true },
      wishlist: [],
    };
    const updated = [...users, newUser];
    setUsers(updated);
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates, avatar: updates.name ? initials(updates.name) : user.avatar };
    setUser(updated);
    setUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
  };

  const openAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setAuthOpen(true);
  };
  const closeAuth = () => setAuthOpen(false);

  const toggleWishlist = (productId: number) => {
    if (!user) {
      openAuth('login');
      return;
    }
    const currentWishlist = user.wishlist || [];
    const isLoved = currentWishlist.includes(productId);
    const updatedWishlist = isLoved
      ? currentWishlist.filter(id => id !== productId)
      : [...currentWishlist, productId];
    
    updateUser({ wishlist: updatedWishlist });
  };

  const isInWishlist = (productId: number): boolean => {
    return !!user?.wishlist?.includes(productId);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, allUsers: users, authOpen, authMode, openAuth, closeAuth, toggleWishlist, isInWishlist }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
