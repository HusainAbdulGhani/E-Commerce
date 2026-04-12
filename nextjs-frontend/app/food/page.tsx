'use client';

import Link from 'next/link';
import { ArrowLeft, Clock, Star, Truck } from 'lucide-react';

const restaurants = [
  { name: 'McDonalds', cuisine: 'Fast Food', rating: 4.8, time: '20-30 mnt', promo: 'Gratis Ongkir', emoji: '🍔', color: 'bg-red-50' },
  { name: 'KFC Indonesia', cuisine: 'Ayam Goreng', rating: 4.7, time: '25-35 mnt', promo: 'Diskon 30%', emoji: '🍗', color: 'bg-orange-50' },
  { name: 'Kopi Kenangan', cuisine: 'Kopi & Minuman', rating: 4.9, time: '15-25 mnt', promo: 'Buy 1 Get 1', emoji: '☕', color: 'bg-amber-50' },
  { name: 'Warung Padang', cuisine: 'Masakan Padang', rating: 4.6, time: '30-40 mnt', promo: 'Gratis Ongkir', emoji: '🍛', color: 'bg-green-50' },
  { name: 'Pizza Hut', cuisine: 'Pizza', rating: 4.5, time: '35-45 mnt', promo: 'Diskon 20%', emoji: '🍕', color: 'bg-red-50' },
  { name: 'Sushi Tei', cuisine: 'Japanese', rating: 4.8, time: '30-40 mnt', promo: 'Cashback 15%', emoji: '🍱', color: 'bg-pink-50' },
];

export default function FoodPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">ShopkuFood</h1>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-sm p-5 text-white">
        <p className="font-extrabold text-2xl mb-1">Pesan Makan Sekarang</p>
        <p className="text-blue-200 text-sm">Gratis ongkir untuk semua restoran hari ini!</p>
        <div className="flex items-center gap-2 mt-3 bg-white rounded-sm px-3 py-2">
          <span className="text-gray-400 text-sm">📍</span>
          <span className="text-gray-600 text-sm">Jakarta Selatan, DKI Jakarta</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {['🍔 Burger', '🍗 Ayam', '☕ Kopi', '🍕 Pizza', '🍜 Mie', '🍱 Bento'].map(cat => (
          <button key={cat} className="bg-white rounded-sm p-3 text-center text-sm font-medium text-gray-700 hover:border-blue-400 border border-gray-200 transition-colors">
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="font-bold text-gray-800">Restoran Terdekat</h2>
        {restaurants.map((r) => (
          <div key={r.name} className="bg-white rounded-sm p-4 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className={`w-14 h-14 ${r.color} rounded-sm flex items-center justify-center text-3xl flex-shrink-0`}>
              {r.emoji}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-bold text-gray-800">{r.name}</p>
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-sm">{r.promo}</span>
              </div>
              <p className="text-gray-500 text-xs">{r.cuisine}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {r.rating}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" /> {r.time}
                </span>
                <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                  <Truck className="w-3 h-3" /> Gratis Ongkir
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
