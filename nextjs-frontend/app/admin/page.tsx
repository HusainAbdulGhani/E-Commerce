'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { ApiResponse, PaginatedData, Product, Order } from '@/types';
import {
  Package, ShoppingBag, TrendingUp, ArrowRight, Plus, BarChart3,
  Megaphone, MessageSquare, Truck, Wallet, Globe, Zap, Star,
  Users, Eye, ShoppingCart, Play, Tag, Gift, CreditCard, Banknote
} from 'lucide-react';

const formatPrice = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  const { data: productsData } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => api.get<ApiResponse<PaginatedData<Product>>>('/products?per_page=5').then(r => r.data),
  });

  const { data: ordersData } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => api.get<ApiResponse<PaginatedData<Order>>>('/admin/orders?per_page=5').then(r => r.data),
  });

  const products = productsData?.data?.data ?? [];
  const orders = ordersData?.data?.data ?? [];
  const totalProducts = productsData?.data?.total ?? 0;
  const totalOrders = ordersData?.data?.total ?? 0;
  const totalRevenue = orders.reduce((s, o) => s + Number(o.total_amount), 0);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Seller Centre Header */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">Shopku Seller Centre</h1>
              <p className="text-blue-200 text-sm">Selamat datang, Admin Shopku Official Store</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-blue-700 rounded-sm px-4 py-2 text-center">
                <p className="text-xs text-blue-300">Saldo Penjual</p>
                <p className="font-bold">{formatPrice(totalRevenue)}</p>
              </div>
              <button className="bg-white text-blue-600 font-bold text-sm px-4 py-2 rounded-sm hover:bg-blue-50 transition-colors">
                Tarik Dana
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Nav tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide">
            {[
              { label: 'Dashboard', href: '/admin', active: true },
              { label: 'Produk', href: '/admin/products', active: false },
              { label: 'Pesanan', href: '/admin/orders', active: false },
              { label: 'Promosi', href: '/admin/promotions', active: false },
              { label: 'Chat', href: '/admin/chat', active: false },
              { label: 'Keuangan', href: '/admin/finance', active: false },
              { label: 'Analitik', href: '/admin/analytics', active: false },
              { label: 'Pengiriman', href: '/admin/shipping', active: false },
              { label: 'Sub-Akun', href: '/admin/subaccounts', active: false },
            ].map(({ label, href, active }) => (
              <Link key={label} href={href}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  active ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Package,     label: 'Total Produk',   value: totalProducts,          sub: 'Aktif',          color: 'text-blue-600',   bg: 'bg-blue-50',   link: '/admin/products' },
            { icon: ShoppingBag, label: 'Total Pesanan',  value: totalOrders,            sub: 'Semua status',   color: 'text-violet-600', bg: 'bg-violet-50', link: '/admin/orders' },
            { icon: TrendingUp,  label: 'Total Pendapatan', value: formatPrice(totalRevenue), sub: 'Bulan ini', color: 'text-green-600',  bg: 'bg-green-50',  link: '/admin/finance' },
            { icon: Eye,         label: 'Pengunjung Toko', value: '2.4rb',               sub: 'Hari ini',       color: 'text-amber-600',  bg: 'bg-amber-50',  link: '/admin/analytics' },
          ].map(({ icon: Icon, label, value, sub, color, bg, link }) => (
            <Link key={label} href={link} className="bg-white rounded-sm p-4 hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 ${bg} rounded-sm flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <p className="text-xl font-bold text-gray-900">{value}</p>
              <p className="text-gray-600 text-sm">{label}</p>
              <p className="text-gray-400 text-xs mt-0.5">{sub}</p>
            </Link>
          ))}
        </div>

        {/* Performance metrics */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Performa Toko Hari Ini
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Pengunjung', value: '2,412', change: '+12%', up: true },
              { label: 'Produk Dilihat', value: '8,934', change: '+8%', up: true },
              { label: 'Konversi', value: '3.2%', change: '-0.5%', up: false },
              { label: 'Chat Dibalas', value: '98%', change: '+2%', up: true },
            ].map(({ label, value, change, up }) => (
              <div key={label} className="text-center p-3 bg-gray-50 rounded-sm">
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{label}</p>
                <p className={`text-xs font-semibold mt-1 ${up ? 'text-green-600' : 'text-red-500'}`}>{change}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4">Aksi Cepat</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Link href="/admin/products/new"
              className="flex items-center gap-3 p-3 border-2 border-blue-600 rounded-sm hover:bg-blue-50 transition-colors">
              <Plus className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Tambah Produk</span>
            </Link>
            <Link href="/admin/promotions"
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-sm hover:border-blue-400 transition-colors">
              <Tag className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Buat Promo</span>
            </Link>
            <Link href="/admin/chat"
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-sm hover:border-blue-400 transition-colors">
              <MessageSquare className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Chat Broadcast</span>
            </Link>
            <Link href="/admin/live"
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-sm hover:border-blue-400 transition-colors">
              <Play className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Mulai Live</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Orders */}
          <div className="bg-white rounded-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800">Pesanan Terbaru</h2>
              <Link href="/admin/orders" className="text-blue-600 text-sm font-medium flex items-center gap-1">
                Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {orders.length === 0 && <p className="text-gray-400 text-sm text-center py-4">Belum ada pesanan</p>}
              {orders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-800 font-mono">{order.id.slice(0, 8)}...</p>
                    <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString('id-ID')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-blue-600">{formatPrice(Number(order.total_amount))}</p>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-sm ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      order.status === 'shipped' ? 'bg-indigo-100 text-indigo-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>{order.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800">Produk Terlaris</h2>
              <Link href="/admin/products" className="text-blue-600 text-sm font-medium flex items-center gap-1">
                Kelola <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {products.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span className={`w-6 h-6 rounded-sm flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    i === 0 ? 'bg-yellow-100 text-yellow-700' :
                    i === 1 ? 'bg-gray-100 text-gray-600' :
                    i === 2 ? 'bg-amber-100 text-amber-700' : 'bg-gray-50 text-gray-400'
                  }`}>{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{p.name}</p>
                    <p className="text-xs text-gray-400">Stok: {p.stock}</p>
                  </div>
                  <p className="text-sm font-bold text-blue-600 flex-shrink-0">{formatPrice(p.price)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Seller Tools */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            Alat Penjual
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Megaphone,     label: 'Shopku Ads',       desc: 'Iklankan produkmu',        color: 'bg-blue-50 text-blue-600',    href: '/admin/ads' },
              { icon: Tag,           label: 'Flash Sale Toko',  desc: 'Promo waktu terbatas',     color: 'bg-red-50 text-red-600',      href: '/admin/flash-sale' },
              { icon: Gift,          label: 'Voucher Toko',     desc: 'Buat diskon sendiri',      color: 'bg-green-50 text-green-600',  href: '/admin/vouchers' },
              { icon: Play,          label: 'Shopku Live',      desc: 'Demo produk live',         color: 'bg-purple-50 text-purple-600', href: '/admin/live' },
              { icon: MessageSquare, label: 'Chat Broadcast',   desc: 'Pesan massal ke pembeli',  color: 'bg-indigo-50 text-indigo-600', href: '/admin/chat' },
              { icon: Star,          label: 'Kelola Ulasan',    desc: 'Balas review pembeli',     color: 'bg-amber-50 text-amber-600',  href: '/admin/reviews' },
              { icon: Truck,         label: 'Manaj. Pengiriman', desc: 'Cetak resi otomatis',     color: 'bg-teal-50 text-teal-600',    href: '/admin/shipping' },
              { icon: BarChart3,     label: 'Analitik Bisnis',  desc: 'Data & performa toko',     color: 'bg-violet-50 text-violet-600', href: '/admin/analytics' },
              { icon: Users,         label: 'Sub-Akun',         desc: 'Kelola akses karyawan',    color: 'bg-indigo-50 text-indigo-600', href: '/admin/subaccounts' },
            ].map(({ icon: Icon, label, desc, color, href }) => (
              <Link key={label} href={href}
                className="flex items-start gap-3 p-3 border border-gray-100 rounded-sm hover:border-blue-300 hover:shadow-sm transition-all">
                <div className={`w-9 h-9 ${color} rounded-sm flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Finance */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-blue-600" />
            Keuangan Toko
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-sm p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-5 h-5" />
                <span className="text-sm font-semibold">Saldo Penjual</span>
              </div>
              <p className="text-2xl font-extrabold">{formatPrice(totalRevenue)}</p>
              <button className="mt-3 bg-white text-blue-600 text-xs font-bold px-4 py-1.5 rounded-sm hover:bg-blue-50 transition-colors">
                Tarik Dana
              </button>
            </div>
            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-sm p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5" />
                <span className="text-sm font-semibold">Dana Cepat</span>
              </div>
              <p className="text-2xl font-extrabold">{formatPrice(totalRevenue * 0.8)}</p>
              <button className="mt-3 bg-white text-green-600 text-xs font-bold px-4 py-1.5 rounded-sm hover:bg-green-50 transition-colors">
                Cairkan Sekarang
              </button>
            </div>
            <div className="bg-gradient-to-r from-amber-500 to-yellow-500 rounded-sm p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Banknote className="w-5 h-5" />
                <span className="text-sm font-semibold">Pinjaman Modal</span>
              </div>
              <p className="text-lg font-bold">Tersedia!</p>
              <p className="text-white/80 text-xs mt-1">Bunga rendah untuk seller aktif</p>
              <button className="mt-2 bg-white text-amber-600 text-xs font-bold px-4 py-1.5 rounded-sm hover:bg-amber-50 transition-colors">
                Ajukan Sekarang
              </button>
            </div>
          </div>
        </div>

        {/* Special Services */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Layanan Khusus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="border border-gray-200 rounded-sm p-4 flex items-start gap-4 hover:border-blue-400 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-blue-50 rounded-sm flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-bold text-gray-800">Shopku Ekspor</p>
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-sm">BARU</span>
                </div>
                <p className="text-gray-500 text-sm">Jual produkmu ke Malaysia, Thailand, Filipina tanpa ribet pengiriman internasional</p>
                <button className="mt-2 text-blue-600 text-xs font-semibold hover:underline">Daftar Program →</button>
              </div>
            </div>
            <div className="border border-gray-200 rounded-sm p-4 flex items-start gap-4 hover:border-blue-400 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-green-50 rounded-sm flex items-center justify-center flex-shrink-0">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800 mb-1">Auto-Reply Chat</p>
                <p className="text-gray-500 text-sm">Balas pesan pembeli otomatis 24/7 meski kamu sedang offline. Jaga performa chat tetap 100%</p>
                <button className="mt-2 text-green-600 text-xs font-semibold hover:underline">Aktifkan Sekarang →</button>
              </div>
            </div>
            <div className="border border-gray-200 rounded-sm p-4 flex items-start gap-4 hover:border-blue-400 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-purple-50 rounded-sm flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800 mb-1">Pembeli Tertarik</p>
                <p className="text-gray-500 text-sm">Lihat siapa yang sudah masukkan produkmu ke keranjang tapi belum checkout. Kirim voucher khusus!</p>
                <button className="mt-2 text-purple-600 text-xs font-semibold hover:underline">Lihat Daftar →</button>
              </div>
            </div>
            <div className="border border-gray-200 rounded-sm p-4 flex items-start gap-4 hover:border-blue-400 transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-amber-50 rounded-sm flex items-center justify-center flex-shrink-0">
                <ShoppingCart className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800 mb-1">Promo Kombo Hemat</p>
                <p className="text-gray-500 text-sm">Beli 2 diskon 5%, beli 3 gratis 1. Dorong pembeli beli lebih banyak sekaligus</p>
                <button className="mt-2 text-amber-600 text-xs font-semibold hover:underline">Buat Promo →</button>
              </div>
            </div>
          </div>
        </div>

        {/* Seller tips */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-sm p-5 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-sm flex items-center justify-center flex-shrink-0">
              <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">Tips Tingkatkan Penjualan</p>
              <p className="text-blue-200 text-sm">Toko yang aktif balas chat dalam 1 jam & rutin live streaming mendapat <strong className="text-white">3x lebih banyak</strong> tampil di halaman utama. Aktifkan Auto-Reply dan jadwalkan Live sekarang!</p>
              <div className="flex gap-3 mt-3">
                <button className="bg-white text-blue-600 text-xs font-bold px-4 py-2 rounded-sm hover:bg-blue-50 transition-colors">
                  Aktifkan Auto-Reply
                </button>
                <button className="bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-sm hover:bg-white/30 transition-colors">
                  Jadwalkan Live
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
