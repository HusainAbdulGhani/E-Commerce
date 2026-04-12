'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import {
  User, ShoppingBag, LogOut, ChevronRight, Zap, Mail, Shield,
  LayoutDashboard, Coins, Crown, Tag, CreditCard, Truck, Star,
  Heart, Bell, MapPin, HelpCircle, Gift, Smartphone, Eye,
  Lock, Fingerprint, Store, Clock, Banknote, History, Settings
} from 'lucide-react';

interface UserData { name: string; email: string; role: string; }

const memberLevels = [
  { level: 'Classic',  color: 'from-gray-400 to-gray-500',   min: 0,      max: 500000,   perks: ['Voucher Selamat Datang', 'Gratis Ongkir Min. Rp 90rb'] },
  { level: 'Silver',   color: 'from-slate-400 to-slate-600', min: 500000, max: 2000000,  perks: ['Voucher Ulang Tahun', 'Gratis Ongkir Min. Rp 60rb', 'Cashback 1%'] },
  { level: 'Gold',     color: 'from-yellow-400 to-amber-500', min: 2000000, max: 5000000, perks: ['Voucher Eksklusif', 'Gratis Ongkir Min. Rp 0', 'Cashback 2%', 'CS Prioritas'] },
  { level: 'Platinum', color: 'from-violet-500 to-purple-700', min: 5000000, max: Infinity, perks: ['Semua Benefit Gold', 'Cashback 3%', 'Early Access Flash Sale', 'Hadiah Ulang Tahun'] },
];

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [coins] = useState(45);
  const [totalSpend] = useState(1250000);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const stored = localStorage.getItem('user_data');
    if (!token) { router.push('/login'); return; }
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
  }, [router]);

  const handleLogout = async () => {
    setIsLoading(true);
    try { await api.post('/auth/logout'); } catch { /* ignore */ } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.dispatchEvent(new Event('auth-change'));
      router.push('/');
    }
  };

  const currentMember = memberLevels.find(m => totalSpend >= m.min && totalSpend < m.max) ?? memberLevels[0];
  const nextMember = memberLevels[memberLevels.indexOf(currentMember) + 1];
  const progress = nextMember ? ((totalSpend - currentMember.min) / (nextMember.min - currentMember.min)) * 100 : 100;

  if (!user) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-3">
      {/* Profile header */}
      <div className={`bg-gradient-to-r ${currentMember.color} rounded-sm p-5 text-white`}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-white/40">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold">{user.name}</h1>
            <p className="text-white/80 text-sm flex items-center gap-1.5 mt-0.5">
              <Mail className="w-3.5 h-3.5" /> {user.email}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Crown className="w-3 h-3 text-yellow-300" /> {currentMember.level} Member
              </span>
              {user.role === 'admin' && (
                <span className="bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Admin
                </span>
              )}
            </div>
          </div>
          <Link href="/account/edit" className="bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-sm transition-colors flex-shrink-0">
            Edit Profil
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/20">
          <Link href="/coins" className="text-center hover:bg-white/10 rounded-sm p-2 transition-colors">
            <p className="text-xl font-bold text-yellow-300">{coins}</p>
            <p className="text-white/70 text-xs">Koin Shopku</p>
          </Link>
          <Link href="/vouchers" className="text-center hover:bg-white/10 rounded-sm p-2 transition-colors">
            <p className="text-xl font-bold">5</p>
            <p className="text-white/70 text-xs">Voucher</p>
          </Link>
          <Link href="/orders" className="text-center hover:bg-white/10 rounded-sm p-2 transition-colors">
            <p className="text-xl font-bold">12</p>
            <p className="text-white/70 text-xs">Pesanan</p>
          </Link>
        </div>
      </div>

      {/* Member progress */}
      <div className="bg-white rounded-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-gray-800">Shopku Member</h2>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${currentMember.color} text-white`}>
            {currentMember.level}
          </span>
        </div>

        {nextMember && (
          <>
            <div className="flex justify-between text-xs text-gray-500 mb-1.5">
              <span>{currentMember.level}</span>
              <span>{nextMember.level}</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
              <div className={`h-full bg-gradient-to-r ${currentMember.color} rounded-full transition-all`}
                style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
            <p className="text-xs text-gray-500">
              Belanja <span className="font-bold text-blue-600">
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(nextMember.min - totalSpend)}
              </span> lagi untuk naik ke {nextMember.level}
            </p>
          </>
        )}

        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs font-semibold text-gray-600 mb-2">Keuntungan {currentMember.level}:</p>
          <div className="flex flex-wrap gap-1.5">
            {currentMember.perks.map(p => (
              <span key={p} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{p}</span>
            ))}
          </div>
        </div>

        {/* Member levels preview */}
        <div className="grid grid-cols-4 gap-2 mt-3">
          {memberLevels.map(m => (
            <div key={m.level} className={`text-center p-2 rounded-sm ${m.level === currentMember.level ? 'ring-2 ring-blue-500' : 'opacity-60'}`}>
              <div className={`w-8 h-8 bg-gradient-to-br ${m.color} rounded-full mx-auto mb-1 flex items-center justify-center`}>
                <Crown className="w-4 h-4 text-white" />
              </div>
              <p className="text-xs font-semibold text-gray-700">{m.level}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Order status shortcuts */}
      <div className="bg-white rounded-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800 text-sm">Pesanan Saya</h2>
          <Link href="/orders" className="text-blue-600 text-xs font-semibold">Lihat Semua →</Link>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {[
            { icon: '💳', label: 'Belum Bayar', count: 1, href: '/orders?tab=pending' },
            { icon: '📦', label: 'Dikemas', count: 2, href: '/orders?tab=processing' },
            { icon: '🚚', label: 'Dikirim', count: 1, href: '/orders?tab=shipped' },
            { icon: '✅', label: 'Selesai', count: 0, href: '/orders?tab=delivered' },
            { icon: '⭐', label: 'Beri Nilai', count: 3, href: '/account/reviews' },
          ].map(({ icon, label, count, href }) => (
            <Link key={label} href={href} className="flex flex-col items-center gap-1 p-2 hover:bg-gray-50 rounded-sm transition-colors relative">
              <span className="text-2xl">{icon}</span>
              <span className="text-xs text-gray-600 text-center leading-tight">{label}</span>
              {count > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Financial section */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-600 rounded-full" />
          Dompet Digital
        </h2>
        <div className="space-y-2">
          <Link href="/pay" className="flex items-center justify-between p-3 bg-blue-50 rounded-sm hover:bg-blue-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-sm flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">ShopkuPay</p>
                <p className="text-gray-500 text-xs">Saldo: Rp 0 • Top-up & Transfer</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </Link>

          <Link href="/paylater" className="flex items-center justify-between p-3 bg-indigo-50 rounded-sm hover:bg-indigo-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-sm flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">PayLater</p>
                <p className="text-gray-500 text-xs">Limit: Rp 2.000.000 • Jatuh tempo: 25 Apr</p>
              </div>
            </div>
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-sm">AKTIF</span>
          </Link>

          <Link href="/pinjam" className="flex items-center justify-between p-3 bg-green-50 rounded-sm hover:bg-green-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-sm flex items-center justify-center">
                <Banknote className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">SPinjam</p>
                <p className="text-gray-500 text-xs">Pinjaman tunai langsung ke rekening</p>
              </div>
            </div>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-sm">TERSEDIA</span>
          </Link>
        </div>
      </div>

      {/* Interaction & Favorites */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-red-500 rounded-full" />
          Favorit & Aktivitas
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Heart,   label: 'Wishlist',        desc: '8 produk',    href: '/wishlist',  color: 'bg-red-50 text-red-500' },
            { icon: Eye,     label: 'Terakhir Dilihat', desc: '15 produk',  href: '/history',   color: 'bg-blue-50 text-blue-500' },
            { icon: Store,   label: 'Toko Diikuti',    desc: '3 toko',      href: '/following', color: 'bg-green-50 text-green-500' },
          ].map(({ icon: Icon, label, desc, href, color }) => (
            <Link key={label} href={href} className="flex flex-col items-center gap-2 p-3 border border-gray-100 rounded-sm hover:border-blue-200 transition-colors text-center">
              <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-xs">{label}</p>
                <p className="text-gray-400 text-xs">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="bg-white rounded-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            Penilaian Saya
          </h2>
          <Link href="/account/reviews" className="text-blue-600 text-xs font-semibold">Lihat Semua →</Link>
        </div>
        <div className="space-y-2">
          {[
            { product: 'Wireless Headphones', rating: 5, date: '10 Apr 2026', status: 'reviewed' },
            { product: 'Smartwatch Pro', rating: 0, date: '8 Apr 2026', status: 'pending' },
            { product: 'Gaming Keyboard', rating: 4, date: '5 Apr 2026', status: 'reviewed' },
          ].map((r) => (
            <div key={r.product} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-800">{r.product}</p>
                <p className="text-xs text-gray-400">{r.date}</p>
              </div>
              {r.status === 'reviewed' ? (
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < r.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                </div>
              ) : (
                <button className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-sm hover:bg-blue-700 transition-colors">
                  Beri Nilai
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Security & Settings */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-green-500 rounded-full" />
          Keamanan & Pengaturan
        </h2>
        <div className="space-y-1">
          {[
            { icon: Lock,        label: 'Keamanan Akun',      desc: 'Password, biometrik, 2FA',         href: '/account/security',  color: 'text-green-600',  bg: 'bg-green-100' },
            { icon: MapPin,      label: 'Daftar Alamat',      desc: '2 alamat tersimpan',               href: '/account/addresses', color: 'text-blue-600',   bg: 'bg-blue-100' },
            { icon: Fingerprint, label: 'Verifikasi Identitas', desc: 'KTP & selfie terverifikasi',     href: '/account/verify',    color: 'text-violet-600', bg: 'bg-violet-100' },
            { icon: Settings,    label: 'Pengaturan Privasi',  desc: 'Kontrol visibilitas aktivitasmu', href: '/account/privacy',   color: 'text-gray-600',   bg: 'bg-gray-100' },
            { icon: Bell,        label: 'Notifikasi',          desc: 'Promo & update pesanan',          href: '/account/notif',     color: 'text-amber-600',  bg: 'bg-amber-100' },
          ].map(({ icon: Icon, label, desc, href, color, bg }) => (
            <Link key={label} href={href} className="flex items-center justify-between px-3 py-3 hover:bg-gray-50 rounded-sm transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 ${bg} rounded-sm flex items-center justify-center`}>
                  <Icon className={`w-4.5 h-4.5 ${color}`} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{label}</p>
                  <p className="text-gray-400 text-xs">{desc}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
          ))}
        </div>
      </div>

      {/* Main menu */}
      <div className="bg-white rounded-sm overflow-hidden divide-y divide-gray-50">
        {user.role === 'admin' && (
          <Link href="/admin" className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-100 rounded-sm flex items-center justify-center">
                <LayoutDashboard className="w-4.5 h-4.5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">Seller Centre</p>
                <p className="text-gray-400 text-xs">Kelola toko & produk</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </Link>
        )}

        {[
          { icon: ShoppingBag, label: 'Riwayat Pesanan',   desc: 'Semua pesanan kamu',          href: '/orders',    color: 'text-violet-600', bg: 'bg-violet-100' },
          { icon: History,     label: 'Terakhir Dilihat',  desc: '15 produk baru-baru ini',     href: '/history',   color: 'text-blue-600',   bg: 'bg-blue-100' },
          { icon: Heart,       label: 'Wishlist',           desc: '8 produk favorit',            href: '/wishlist',  color: 'text-red-500',    bg: 'bg-red-100' },
          { icon: Store,       label: 'Toko Diikuti',       desc: '3 toko langganan',            href: '/following', color: 'text-green-600',  bg: 'bg-green-100' },
          { icon: Coins,       label: 'Koin Shopku',        desc: `${coins} koin tersedia`,      href: '/coins',     color: 'text-amber-600',  bg: 'bg-amber-100' },
          { icon: Tag,         label: 'Voucher Saya',       desc: '5 voucher aktif',             href: '/vouchers',  color: 'text-blue-600',   bg: 'bg-blue-100' },
          { icon: Truck,       label: 'Lacak Pesanan',      desc: 'Cek posisi paketmu',          href: '/orders',    color: 'text-indigo-600', bg: 'bg-indigo-100' },
          { icon: HelpCircle,  label: 'Pusat Bantuan',      desc: 'FAQ & hubungi CS',            href: '/help',      color: 'text-gray-500',   bg: 'bg-gray-100' },
          { icon: Zap,         label: 'Jelajahi Produk',    desc: 'Temukan produk terbaru',      href: '/products',  color: 'text-blue-600',   bg: 'bg-blue-100' },
        ].map(({ icon: Icon, label, desc, href, color, bg }) => (
          <Link key={label} href={href} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 ${bg} rounded-sm flex items-center justify-center`}>
                <Icon className={`w-4.5 h-4.5 ${color}`} />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">{label}</p>
                <p className="text-gray-400 text-xs">{desc}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </Link>
        ))}

        <button onClick={handleLogout} disabled={isLoading}
          className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-red-50 transition-colors disabled:opacity-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-red-100 rounded-sm flex items-center justify-center">
              <LogOut className="w-4.5 h-4.5 text-red-500" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-red-500 text-sm">Keluar</p>
              <p className="text-gray-400 text-xs">Sampai jumpa lagi!</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-red-300" />
        </button>
      </div>

      {/* Pro tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-sm p-4">
        <p className="font-bold text-blue-800 text-sm mb-1">💡 Tips Pro Member</p>
        <p className="text-blue-700 text-xs leading-relaxed">
          Cek bagian <strong>Shopku Member</strong> di profilmu secara rutin. Kadang ada voucher gratis ongkir eksklusif yang hanya muncul di sana dan harus diklaim manual sebelum dipakai belanja!
        </p>
      </div>
    </div>
  );
}
