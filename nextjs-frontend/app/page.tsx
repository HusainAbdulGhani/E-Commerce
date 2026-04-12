'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { ApiResponse, PaginatedData, Product, Category } from '@/types';
import ProductCard from '@/components/ProductCard';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import { ArrowRight, Flame, Clock, ShieldCheck, Truck, RefreshCw, Headphones, Star, Zap, Play, Coins, Crown, Gift, Gamepad2, CheckCircle } from 'lucide-react';

const categoryConfig: Record<string, { emoji: string; bg: string }> = {
  electronics:  { emoji: '⚡', bg: 'bg-blue-50' },
  fashion:      { emoji: '👗', bg: 'bg-pink-50' },
  'home-living':{ emoji: '🏠', bg: 'bg-amber-50' },
  sports:       { emoji: '🏃', bg: 'bg-green-50' },
  beauty:       { emoji: '✨', bg: 'bg-purple-50' },
};

function FlashSaleCountdown() {
  const [time, setTime] = useState({ h: 11, m: 45, s: 30 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <div className="flex items-center gap-1">
      {[pad(time.h), pad(time.m), pad(time.s)].map((v, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="bg-gray-900 text-white text-xs font-bold px-1.5 py-0.5 rounded-sm">{v}</span>
          {i < 2 && <span className="text-gray-900 font-bold text-xs">:</span>}
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { data: productsData, isLoading } = useQuery({
    queryKey: ['products', 'home'],
    queryFn: () => api.get<ApiResponse<PaginatedData<Product>>>('/products?per_page=12').then(r => r.data),
  });

  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get<ApiResponse<Category[]>>('/categories').then(r => r.data),
    staleTime: Infinity,
  });

  const products = productsData?.data?.data ?? [];
  const categories = catData?.data ?? [];
  const flashSale = products.filter(p => p.stock > 0).slice(0, 6);
  const recommended = products.slice(0, 10);

  return (
    <div className="space-y-2 pb-8">
      {/* Top promo bar */}
      <div className="bg-blue-700 text-white text-xs text-center py-1.5 font-medium">
        🎉 Gratis Ongkir Min. Rp 0 • Koin Shopku Berlipat Ganda Hari Ini • VIP Member Cashback 3%
      </div>

      {/* Hero Banner */}
      <div className="bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Main banner */}
            <div className="md:col-span-2 bg-gradient-to-r from-blue-700 to-indigo-700 rounded-sm p-6 text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/4 translate-x-1/4" />
              <div className="absolute right-12 bottom-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/4" />
              <div className="relative">
                <span className="bg-yellow-400 text-blue-900 text-xs font-extrabold px-2 py-0.5 rounded-sm">🔥 FLASH SALE</span>
                <h2 className="text-3xl font-extrabold mt-2">Diskon Hingga 90%</h2>
                <p className="text-blue-200 text-sm mt-1">Ribuan produk pilihan dengan harga terbaik</p>
                <div className="flex items-center gap-3 mt-3">
                  <FlashSaleCountdown />
                  <Link href="/products" className="bg-white text-blue-700 text-xs font-bold px-4 py-2 rounded-sm hover:bg-blue-50 transition-colors">
                    Belanja Sekarang
                  </Link>
                </div>
              </div>
            </div>
            {/* Side banners */}
            <div className="flex flex-col gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-sm p-4 text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Play className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Shopku Live 🔴</p>
                  <p className="text-white/80 text-xs">Belanja sambil nonton live</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-amber-500 to-yellow-500 rounded-sm p-4 text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Coins className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Koin Shopku</p>
                  <p className="text-white/80 text-xs">Check-in & kumpulkan koin</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-sm p-4 text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Shopku VIP</p>
                  <p className="text-white/80 text-xs">Gratis ongkir tanpa syarat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 space-y-2">
        {/* Feature shortcuts */}
        <div className="bg-white rounded-sm p-4">
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
            {[
              { icon: '🔴', label: 'Shopku Live', href: '/live' },
              { icon: '🪙', label: 'Koin Shopku', href: '/coins' },
              { icon: '👑', label: 'VIP Member', href: '/vip' },
              { icon: '🎮', label: 'Shopku Games', href: '/games' },
              { icon: '🎁', label: 'Voucher', href: '/vouchers' },
              { icon: '🚀', label: 'Kirim Kilat', href: '/products' },
              { icon: '💳', label: 'ShopkuPay', href: '/pay' },
              { icon: '🏪', label: 'Shopku Mall', href: '/products' },
              { icon: '🤝', label: 'Afiliasi', href: '/affiliate' },
              { icon: '📦', label: 'COD', href: '/products' },
            ].map(({ icon, label, href }) => (
              <Link key={label} href={href} className="flex flex-col items-center gap-1.5 group">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-2xl group-hover:bg-blue-100 transition-colors">
                  {icon}
                </div>
                <span className="text-xs text-gray-600 text-center leading-tight">{label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-blue-600 rounded-full inline-block" />
            Kategori
          </h2>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
            {categories.map((cat) => {
              const cfg = categoryConfig[cat.slug] ?? { emoji: '📦', bg: 'bg-gray-50' };
              return (
                <Link key={cat.id} href={`/products?category=${cat.id}`} className="flex flex-col items-center gap-1.5 group">
                  <div className={`w-12 h-12 ${cfg.bg} rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                    {cfg.emoji}
                  </div>
                  <span className="text-xs text-gray-600 text-center leading-tight">{cat.name}</span>
                </Link>
              );
            })}
            <Link href="/products" className="flex flex-col items-center gap-1.5 group">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">🛍️</div>
              <span className="text-xs text-gray-600 text-center">Semua</span>
            </Link>
          </div>
        </div>

        {/* VIP Banner */}
        <div className="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 rounded-sm p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Crown className="w-8 h-8 text-yellow-800" />
            <div>
              <p className="font-extrabold text-yellow-900">Shopku VIP Member</p>
              <p className="text-yellow-800 text-xs">Gratis ongkir tanpa syarat + Cashback Koin 3%</p>
            </div>
          </div>
          <button className="bg-yellow-900 text-yellow-100 text-xs font-bold px-4 py-2 rounded-sm hover:bg-yellow-800 transition-colors flex-shrink-0">
            Daftar VIP
          </button>
        </div>

        {/* Flash Sale */}
        <div className="bg-white rounded-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <Flame className="w-5 h-5 text-blue-600" />
                <h2 className="font-extrabold text-blue-600 text-lg uppercase tracking-wide">Flash Sale</h2>
              </div>
              <div className="flex items-center gap-1 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-sm">
                <Clock className="w-3 h-3" />
                <FlashSaleCountdown />
              </div>
            </div>
            <Link href="/products" className="text-blue-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {isLoading ? <LoadingSkeleton count={6} /> : (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {flashSale.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>

        {/* Shopku Live */}
        <div className="bg-white rounded-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <h2 className="font-bold text-gray-800">Shopku Live</h2>
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-sm">LIVE</span>
            </div>
            <Link href="/live" className="text-blue-600 text-sm font-semibold">Lihat Semua</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { title: 'Flash Sale Elektronik', viewers: '12.4rb', host: 'TechStore ID', color: 'from-blue-500 to-indigo-600' },
              { title: 'Fashion Wanita Terkini', viewers: '8.2rb', host: 'FashionHub', color: 'from-pink-500 to-rose-600' },
              { title: 'Produk Kecantikan', viewers: '5.7rb', host: 'BeautyWorld', color: 'from-purple-500 to-violet-600' },
              { title: 'Peralatan Rumah', viewers: '3.1rb', host: 'HomeDecor', color: 'from-green-500 to-teal-600' },
            ].map((live) => (
              <div key={live.title} className={`bg-gradient-to-br ${live.color} rounded-sm p-4 text-white relative overflow-hidden cursor-pointer hover:opacity-90 transition-opacity`}>
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-sm">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  LIVE
                </div>
                <Play className="w-8 h-8 text-white/80 mb-2" />
                <p className="font-bold text-sm line-clamp-2">{live.title}</p>
                <p className="text-white/70 text-xs mt-1">{live.host}</p>
                <p className="text-white/70 text-xs">{live.viewers} penonton</p>
              </div>
            ))}
          </div>
        </div>

        {/* Promo row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { icon: Gift, title: 'Voucher Gratis', desc: 'Klaim sekarang', color: 'bg-blue-600', href: '/vouchers' },
            { icon: Coins, title: 'Koin Shopku', desc: 'Check-in harian', color: 'bg-amber-500', href: '/coins' },
            { icon: Gamepad2, title: 'Shopku Games', desc: 'Main & menang', color: 'bg-purple-600', href: '/games' },
            { icon: Zap, title: 'Kirim Kilat', desc: 'Sampai hari ini', color: 'bg-green-600', href: '/products' },
          ].map(({ icon: Icon, title, desc, color, href }) => (
            <Link key={title} href={href} className={`${color} rounded-sm p-4 text-white flex items-center gap-3 hover:opacity-90 transition-opacity`}>
              <Icon className="w-8 h-8 text-white/80 flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">{title}</p>
                <p className="text-white/70 text-xs">{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Shopku Mall */}
        <div className="bg-white rounded-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-sm">MALL</span>
              <h2 className="font-bold text-gray-800">Shopku Mall</h2>
              <CheckCircle className="w-4 h-4 text-blue-600" />
            </div>
            <Link href="/products" className="text-blue-600 text-sm font-semibold">Lihat Semua</Link>
          </div>
          <div className="flex items-center gap-2 mb-3 bg-blue-50 rounded-sm px-3 py-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <p className="text-xs text-blue-700 font-medium">Garansi 100% Original • Pengembalian Dana Jika Tidak Asli</p>
          </div>
          {isLoading ? <LoadingSkeleton count={5} /> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {recommended.slice(0, 5).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>

        {/* Recommended */}
        <div className="bg-white rounded-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <span className="w-1 h-5 bg-blue-600 rounded-full inline-block" />
              Rekomendasi Untuk Kamu
            </h2>
            <Link href="/products" className="text-blue-600 text-sm font-semibold flex items-center gap-1">
              Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {isLoading ? <LoadingSkeleton count={10} /> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {recommended.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>

        {/* Affiliate Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-sm p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <span className="font-bold text-sm uppercase tracking-wide">Program Afiliasi Shopku</span>
            </div>
            <h3 className="text-2xl font-extrabold">Bagikan & Dapatkan Komisi</h3>
            <p className="text-blue-200 text-sm mt-1">Bagikan link produk ke media sosial dan dapatkan komisi hingga 10%</p>
          </div>
          <button className="flex-shrink-0 bg-white text-blue-700 font-bold px-8 py-3 rounded-sm hover:bg-blue-50 transition-colors">
            Daftar Sekarang
          </button>
        </div>

        {/* Features */}
        <div className="bg-white rounded-sm p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck,       title: 'Gratis Ongkir',     desc: 'Min. Rp 0 untuk VIP',    color: 'text-blue-600' },
              { icon: ShieldCheck, title: 'Garansi 100% Ori',  desc: 'Uang kembali jika palsu', color: 'text-green-500' },
              { icon: RefreshCw,   title: 'Mudah Dikembalikan', desc: 'Garansi 30 hari',         color: 'text-purple-500' },
              { icon: Headphones,  title: 'CS 24/7',           desc: 'Siap membantu kamu',      color: 'text-amber-500' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="flex items-center gap-3">
                <Icon className={`w-8 h-8 ${color} flex-shrink-0`} />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{title}</p>
                  <p className="text-gray-400 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
