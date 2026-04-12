'use client';

import Link from 'next/link';
import { ArrowLeft, Coins, Gift, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const checkInDays = [
  { day: 1, coins: 10, done: true },
  { day: 2, coins: 15, done: true },
  { day: 3, coins: 20, done: true },
  { day: 4, coins: 25, done: false },
  { day: 5, coins: 30, done: false },
  { day: 6, coins: 40, done: false },
  { day: 7, coins: 100, done: false },
];

export default function CoinsPage() {
  const [checkedIn, setCheckedIn] = useState(false);
  const totalCoins = 45;

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Koin Shopku</h1>
      </div>

      {/* Balance */}
      <div className="bg-gradient-to-r from-amber-400 to-yellow-500 rounded-sm p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Coins className="w-8 h-8" />
          <div>
            <p className="text-white/80 text-sm">Total Koin Kamu</p>
            <p className="text-4xl font-extrabold">{totalCoins}</p>
          </div>
        </div>
        <p className="text-white/80 text-xs">1 Koin = Rp 1 diskon belanja</p>
      </div>

      {/* Check-in */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-4">Check-in Harian</h2>
        <div className="grid grid-cols-7 gap-2 mb-4">
          {checkInDays.map(({ day, coins, done }) => (
            <div key={day} className={`flex flex-col items-center p-2 rounded-sm border-2 ${done ? 'border-amber-400 bg-amber-50' : 'border-gray-200 bg-gray-50'}`}>
              {done ? (
                <CheckCircle className="w-5 h-5 text-amber-500 mb-1" />
              ) : (
                <Coins className="w-5 h-5 text-gray-300 mb-1" />
              )}
              <p className="text-xs font-bold text-gray-600">H{day}</p>
              <p className="text-xs text-amber-500 font-semibold">+{coins}</p>
            </div>
          ))}
        </div>
        <button
          onClick={() => setCheckedIn(true)}
          disabled={checkedIn}
          className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-3 rounded-sm transition-colors"
        >
          {checkedIn ? '✓ Sudah Check-in Hari Ini' : 'Check-in Sekarang (+25 Koin)'}
        </button>
      </div>

      {/* How to earn */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-3">Cara Dapat Koin</h2>
        <div className="space-y-3">
          {[
            { icon: '🛍️', title: 'Belanja', desc: 'Dapatkan koin dari setiap pembelian', coins: '+1 per Rp 10.000' },
            { icon: '📅', title: 'Check-in Harian', desc: 'Login setiap hari untuk koin gratis', coins: '+10 s/d +100' },
            { icon: '⭐', title: 'Beri Ulasan', desc: 'Review produk yang sudah dibeli', coins: '+5 per ulasan' },
            { icon: '🎮', title: 'Main Games', desc: 'Menangkan koin dari Shopku Games', coins: 'Variatif' },
          ].map(({ icon, title, desc, coins }) => (
            <div key={title} className="flex items-center gap-3 p-3 bg-gray-50 rounded-sm">
              <span className="text-2xl">{icon}</span>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{title}</p>
                <p className="text-gray-400 text-xs">{desc}</p>
              </div>
              <span className="text-amber-500 font-bold text-sm">{coins}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
