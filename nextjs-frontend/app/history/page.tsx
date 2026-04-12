'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Eye, ShoppingCart } from 'lucide-react';
import { dummyProducts } from '@/lib/dummyData';
import { useCartStore } from '@/store/cartStore';
import { toast } from '@/components/Toast';

export default function HistoryPage() {
  const recentlyViewed = dummyProducts.slice(0, 8);
  const addItem = useCartStore(s => s.addItem);

  const formatPrice = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-500" /> Terakhir Dilihat
          </h1>
          <p className="text-gray-500 text-xs">{recentlyViewed.length} produk baru-baru ini</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {recentlyViewed.map((p) => (
          <div key={p.id} className="bg-white rounded-sm overflow-hidden hover:shadow-md transition-shadow">
            <Link href={`/products/${p.id}`}>
              <div className="relative aspect-square bg-gray-50">
                {p.image_url && <Image src={p.image_url} alt={p.name} fill className="object-cover" />}
              </div>
            </Link>
            <div className="p-3">
              <Link href={`/products/${p.id}`}>
                <p className="text-sm text-gray-800 line-clamp-2 hover:text-blue-600 transition-colors">{p.name}</p>
              </Link>
              <p className="text-blue-600 font-bold text-sm mt-1">{formatPrice(p.price)}</p>
              <button
                onClick={() => { addItem(p); toast(`${p.name.slice(0, 20)}... ditambahkan!`); }}
                disabled={p.stock === 0}
                className="w-full mt-2 flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 text-white disabled:text-gray-400 text-xs font-bold py-2 rounded-sm transition-colors">
                <ShoppingCart className="w-3.5 h-3.5" />
                {p.stock === 0 ? 'Habis' : '+ Keranjang'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
