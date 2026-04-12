'use client';

import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import { useCartStore } from '@/store/cartStore';
import { ShoppingCart, Search, Bell, ChevronDown, Menu, X, User, Package, LogOut, LayoutDashboard } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

interface UserData { name: string; email: string; role: string; }

export default function Navbar() {
  const items = useCartStore((state) => state.items);
  const [user, setUser] = useState<UserData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const checkAuth = useCallback(() => {
    const token = localStorage.getItem('auth_token');
    const stored = localStorage.getItem('user_data');
    if (token && stored) {
      try { setUser(JSON.parse(stored)); } catch { setUser(null); }
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => { checkAuth(); }, [pathname, checkAuth]);
  useEffect(() => {
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, [checkAuth]);

  const totalQty = items.reduce((s, i) => s + i.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    window.dispatchEvent(new Event('auth-change'));
    setDropdownOpen(false);
    router.push('/');
  };

  return (
    <header className="bg-blue-500 sticky top-0 z-50 shadow-md">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
            {/* SVG Logo Mark */}
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="shopku-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FBBF24"/>
                  <stop offset="100%" stopColor="#F59E0B"/>
                </linearGradient>
              </defs>
              {/* Bag shape */}
              <rect x="4" y="14" width="28" height="18" rx="3" fill="url(#shopku-grad)"/>
              {/* Bag handle */}
              <path d="M12 14V11C12 7.686 14.686 5 18 5C21.314 5 24 7.686 24 11V14" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              {/* Shine */}
              <rect x="4" y="14" width="28" height="6" rx="3" fill="white" fillOpacity="0.15"/>
              {/* Lightning bolt */}
              <path d="M20 18L16 24H19L18 30L22 23H19L20 18Z" fill="white" fillOpacity="0.9"/>
            </svg>
            {/* Wordmark */}
            <span className="font-extrabold text-xl tracking-tight text-white leading-none hidden sm:block">
              Shop<span className="text-yellow-300">Ku</span>
            </span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
            <div className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search in Shopku"
                className="flex-1 px-4 py-2.5 text-sm rounded-l-sm focus:outline-none text-gray-800"
              />
              <button type="submit" className="bg-blue-700 hover:bg-blue-800 px-5 py-2.5 rounded-r-sm transition-colors">
                <Search className="w-5 h-5 text-white" />
              </button>
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* Cart */}
            <Link href="/cart" className="relative flex flex-col items-center text-white hover:text-yellow-200 transition-colors">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                {totalQty > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-300 text-blue-800 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalQty > 9 ? '9+' : totalQty}
                  </span>
                )}
              </div>
              <span className="text-xs mt-0.5 hidden sm:block">Cart</span>
            </Link>

            {/* Notification */}
            <button className="flex flex-col items-center text-white hover:text-yellow-200 transition-colors hidden sm:flex">
              <Bell className="w-6 h-6" />
              <span className="text-xs mt-0.5">Notif</span>
            </button>

            {/* Auth */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-white hover:text-yellow-200 transition-colors"
                >
                  <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium hidden sm:block max-w-[80px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 hidden sm:block" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
                      <p className="text-gray-400 text-xs">{user.email}</p>
                    </div>
                    {user.role === 'admin' && (
                      <Link href="/admin" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                      </Link>
                    )}
                    <Link href="/account" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                      <User className="w-4 h-4" /> My Account
                    </Link>
                    <Link href="/orders" onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                      <Package className="w-4 h-4" /> My Orders
                    </Link>
                    <button onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/register" className="text-white text-sm hover:text-yellow-200 transition-colors hidden sm:block">
                  Register
                </Link>
                <span className="text-white/50 hidden sm:block">|</span>
                <Link href="/login" className="text-white text-sm font-semibold hover:text-yellow-200 transition-colors">
                  Login
                </Link>
              </div>
            )}

            {/* Mobile menu */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="sm:hidden text-white">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <div className="bg-blue-700 hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide py-2">
            {['Electronics', 'Fashion', 'Home & Living', 'Sports', 'Beauty', 'Flash Sale 🔥', 'New Arrivals ✨'].map((cat) => (
              <Link key={cat} href="/products"
                className="text-white/90 hover:text-white text-xs font-medium whitespace-nowrap transition-colors">
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-700 px-4 py-3 space-y-2">
          <Link href="/" onClick={() => setMenuOpen(false)} className="block text-white text-sm py-1.5">Home</Link>
          <Link href="/products" onClick={() => setMenuOpen(false)} className="block text-white text-sm py-1.5">Products</Link>
          {user ? (
            <>
              <Link href="/account" onClick={() => setMenuOpen(false)} className="block text-white text-sm py-1.5">Account</Link>
              <Link href="/orders" onClick={() => setMenuOpen(false)} className="block text-white text-sm py-1.5">Orders</Link>
              <button onClick={handleLogout} className="block text-white/70 text-sm py-1.5">Sign Out</button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={() => setMenuOpen(false)} className="block text-white text-sm py-1.5">Login</Link>
              <Link href="/register" onClick={() => setMenuOpen(false)} className="block text-white text-sm py-1.5">Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
