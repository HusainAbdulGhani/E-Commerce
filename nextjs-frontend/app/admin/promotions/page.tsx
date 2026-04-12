'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Tag, Zap, Gift, ShoppingCart, Plus, Megaphone } from 'lucide-react';

const activePromos = [
  { id: 1, type: 'flash', name: 'Flash Sale Elektronik', discount: '50%', status: 'active', ends: '2026-04-15', products: 5 },
  { id: 2, type: 'voucher', name: 'Voucher SHOPKU50', discount: 'Rp 50.000', status: 'active', ends: '2026-04-30', products: 0 },
  { id: 3, type: 'combo', name: 'Beli 2 Diskon 10%', discount: '10%', status: 'scheduled', ends: '2026-05-01', products: 8 },
];

export default function PromotionsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Link href="/admin" className="p-1.5 hover:bg-blue-700 rounded-sm transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-lg font-bold">Promosi & Pemasaran</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Promo types */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Zap,         label: 'Flash Sale Toko',    desc: 'Diskon waktu terbatas',    color: 'bg-red-50 text-red-600',      border: 'hover:border-red-300' },
            { icon: Tag,         label: 'Voucher Toko',       desc: 'Kode diskon untuk pembeli', color: 'bg-blue-50 text-blue-600',   border: 'hover:border-blue-300' },
            { icon: ShoppingCart, label: 'Promo Kombo',       desc: 'Beli lebih hemat lebih',   color: 'bg-green-50 text-green-600',  border: 'hover:border-green-300' },
            { icon: Gift,        label: 'Pilih Hadiah',       desc: 'Gratis produk tertentu',   color: 'bg-purple-50 text-purple-600', border: 'hover:border-purple-300' },
          ].map(({ icon: Icon, label, desc, color, border }) => (
            <button key={label} className={`bg-white rounded-sm p-4 border border-gray-200 ${border} transition-colors text-left hover:shadow-sm`}>
              <div className={`w-10 h-10 ${color} rounded-sm flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-semibold text-gray-800 text-sm">{label}</p>
              <p className="text-gray-400 text-xs mt-0.5">{desc}</p>
              <div className="flex items-center gap-1 mt-2 text-blue-600 text-xs font-semibold">
                <Plus className="w-3 h-3" /> Buat Baru
              </div>
            </button>
          ))}
        </div>

        {/* Shopku Ads */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-sm p-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-sm flex items-center justify-center">
                <Megaphone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">Shopku Ads</p>
                <p className="text-blue-200 text-sm">Iklankan produkmu di hasil pencarian & halaman produk serupa</p>
              </div>
            </div>
            <button className="bg-white text-blue-600 font-bold text-sm px-5 py-2.5 rounded-sm hover:bg-blue-50 transition-colors flex-shrink-0">
              Buat Iklan
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/20">
            {[
              { label: 'Iklan Aktif', value: '3' },
              { label: 'Total Klik', value: '1,234' },
              { label: 'Budget Tersisa', value: 'Rp 150.000' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="text-xl font-bold">{value}</p>
                <p className="text-blue-200 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Active promos */}
        <div className="bg-white rounded-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">Promo Aktif</h2>
            <div className="flex gap-2">
              {['all', 'active', 'scheduled', 'ended'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`text-xs px-3 py-1.5 rounded-sm font-medium transition-colors ${
                    activeTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}>
                  {tab === 'all' ? 'Semua' : tab === 'active' ? 'Aktif' : tab === 'scheduled' ? 'Terjadwal' : 'Berakhir'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {activePromos.map((promo) => (
              <div key={promo.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-sm hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-sm flex items-center justify-center ${
                    promo.type === 'flash' ? 'bg-red-50' : promo.type === 'voucher' ? 'bg-blue-50' : 'bg-green-50'
                  }`}>
                    {promo.type === 'flash' ? <Zap className="w-4 h-4 text-red-600" /> :
                     promo.type === 'voucher' ? <Tag className="w-4 h-4 text-blue-600" /> :
                     <ShoppingCart className="w-4 h-4 text-green-600" />}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{promo.name}</p>
                    <p className="text-gray-400 text-xs">Diskon: {promo.discount} • Berakhir: {promo.ends}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded-sm ${
                    promo.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {promo.status === 'active' ? 'Aktif' : 'Terjadwal'}
                  </span>
                  <button className="text-blue-600 text-xs font-semibold hover:underline">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
