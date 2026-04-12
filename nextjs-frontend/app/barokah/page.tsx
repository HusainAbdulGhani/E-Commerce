'use client';

import Link from 'next/link';
import { ArrowLeft, Clock, Heart, BookOpen, Star } from 'lucide-react';

const prayerTimes = [
  { name: 'Subuh',   time: '04:32', passed: true },
  { name: 'Dzuhur',  time: '12:01', passed: true },
  { name: 'Ashar',   time: '15:18', passed: false, next: true },
  { name: 'Maghrib', time: '17:58', passed: false },
  { name: 'Isya',    time: '19:10', passed: false },
];

const halalProducts = [
  { name: 'Madu Murni Hutan', price: 89000, cert: 'MUI', rating: 4.9, emoji: '🍯' },
  { name: 'Kurma Medjool Premium', price: 125000, cert: 'MUI', rating: 4.8, emoji: '🌴' },
  { name: 'Susu Kambing Etawa', price: 65000, cert: 'MUI', rating: 4.7, emoji: '🥛' },
  { name: 'Minyak Zaitun Extra Virgin', price: 95000, cert: 'MUI', rating: 4.8, emoji: '🫒' },
];

export default function BarokahPage() {
  const formatPrice = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Shopku Barokah</h1>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-700 rounded-sm p-5 text-white">
        <p className="text-2xl font-extrabold mb-1">🕌 Shopku Barokah</p>
        <p className="text-green-200 text-sm">Produk Halal Bersertifikat • Jadwal Sholat • Zakat & Donasi</p>
      </div>

      {/* Prayer times */}
      <div className="bg-white rounded-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Clock className="w-4 h-4 text-green-600" /> Jadwal Sholat
          </h2>
          <span className="text-xs text-gray-400">Jakarta, 11 Apr 2026</span>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {prayerTimes.map(({ name, time, passed, next }) => (
            <div key={name} className={`text-center p-3 rounded-sm ${
              next ? 'bg-green-600 text-white' : passed ? 'bg-gray-50 text-gray-400' : 'bg-green-50 text-green-800'
            }`}>
              <p className="text-xs font-semibold">{name}</p>
              <p className="font-bold text-sm mt-1">{time}</p>
              {next && <p className="text-xs text-green-200 mt-0.5">Berikutnya</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Zakat & Donasi */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Heart className="w-4 h-4 text-red-500" /> Zakat & Donasi
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { title: 'Zakat Fitrah', desc: 'Rp 45.000/jiwa', color: 'from-green-500 to-teal-600' },
            { title: 'Zakat Maal', desc: 'Hitung & bayar zakat', color: 'from-blue-500 to-indigo-600' },
            { title: 'Infaq & Sedekah', desc: 'Mulai dari Rp 1.000', color: 'from-amber-500 to-orange-600' },
            { title: 'Wakaf', desc: 'Investasi akhirat', color: 'from-purple-500 to-violet-600' },
          ].map(({ title, desc, color }) => (
            <button key={title} className={`bg-gradient-to-r ${color} rounded-sm p-4 text-white text-left hover:opacity-90 transition-opacity`}>
              <p className="font-bold text-sm">{title}</p>
              <p className="text-white/80 text-xs mt-0.5">{desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Halal products */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-green-600" /> Produk Halal Bersertifikat
        </h2>
        <div className="space-y-3">
          {halalProducts.map((p) => (
            <div key={p.name} className="flex items-center gap-3 p-3 border border-gray-100 rounded-sm hover:border-green-200 transition-colors">
              <div className="w-12 h-12 bg-green-50 rounded-sm flex items-center justify-center text-2xl flex-shrink-0">
                {p.emoji}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{p.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-1.5 py-0.5 rounded-sm">✓ {p.cert}</span>
                  <span className="flex items-center gap-0.5 text-xs text-gray-500">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {p.rating}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600 text-sm">{formatPrice(p.price)}</p>
                <button className="text-xs text-blue-600 font-semibold hover:underline mt-0.5">+ Keranjang</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
