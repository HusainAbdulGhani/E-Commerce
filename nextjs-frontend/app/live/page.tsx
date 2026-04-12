'use client';

import Link from 'next/link';
import { Play, Users, ArrowLeft } from 'lucide-react';

const liveStreams = [
  { id: 1, title: 'Flash Sale Elektronik Terbesar!', host: 'TechStore Official', viewers: '12.4rb', color: 'from-blue-500 to-indigo-600', products: 24 },
  { id: 2, title: 'Fashion Wanita Terkini 2026', host: 'FashionHub ID', viewers: '8.2rb', color: 'from-pink-500 to-rose-600', products: 18 },
  { id: 3, title: 'Produk Kecantikan & Skincare', host: 'BeautyWorld', viewers: '5.7rb', color: 'from-purple-500 to-violet-600', products: 32 },
  { id: 4, title: 'Peralatan Rumah Tangga', host: 'HomeDecor Store', viewers: '3.1rb', color: 'from-green-500 to-teal-600', products: 15 },
  { id: 5, title: 'Olahraga & Fitness Equipment', host: 'SportZone', viewers: '2.8rb', color: 'from-amber-500 to-orange-600', products: 20 },
  { id: 6, title: 'Gadget & Aksesoris Terbaru', host: 'GadgetHub', viewers: '9.1rb', color: 'from-cyan-500 to-blue-600', products: 28 },
];

export default function LivePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
            Shopku Live
          </h1>
          <p className="text-gray-500 text-sm">{liveStreams.length} siaran langsung aktif</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {liveStreams.map((stream) => (
          <div key={stream.id} className={`bg-gradient-to-br ${stream.color} rounded-sm p-6 text-white relative overflow-hidden cursor-pointer hover:opacity-90 transition-opacity`}>
            <div className="absolute top-3 right-3 flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-sm">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              LIVE
            </div>
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />

            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <Play className="w-7 h-7 text-white" />
            </div>

            <h3 className="font-bold text-lg leading-snug mb-1">{stream.title}</h3>
            <p className="text-white/80 text-sm mb-3">{stream.host}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-white/80 text-xs">
                <Users className="w-3.5 h-3.5" />
                {stream.viewers} penonton
              </div>
              <span className="text-white/80 text-xs">{stream.products} produk</span>
            </div>

            <button className="w-full mt-4 bg-white/20 hover:bg-white/30 text-white font-semibold py-2 rounded-sm text-sm transition-colors">
              Tonton Sekarang
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
