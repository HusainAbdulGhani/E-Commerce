'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { dummyProducts } from '@/lib/dummyData';
import { useCartStore } from '@/store/cartStore';
import { toast } from '@/components/Toast';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(dummyProducts.slice(0, 6));
  const addItem = useCartStore(s => s.addItem);

  const formatPrice = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  const remove = (id: string) => setWishlist(prev => prev.filter(p => p.id !== id));

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" /> Wishlist Saya
          </h1>
          <p className="text-gray-500 text-xs">{wishlist.length} produk tersimpan</p>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-white rounded-sm p-12 text-center">
          <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <p className="text-gray-600 font-semibold">Wishlist kosong</p>
          <p className="text-gray-400 text-sm mt-1 mb-6">Klik ikon ❤️ pada produk untuk menyimpannya</p>
          <Link href="/products" className="bg-blue-600 text-white font-bold px-6 py-3 rounded-sm hover:bg-blue-700 transition-colors text-sm">
            Jelajahi Produk
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {wishlist.map((p) => (
            <div key={p.id} className="bg-white rounded-sm p-4 flex items-center gap-4 hover:shadow-sm transition-shadow">
              <div className="relative w-16 h-16 rounded-sm overflow-hidden bg-gray-50 flex-shrink-0">
                {p.image_url && <Image src={p.image_url} alt={p.name} fill className="object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${p.id}`}>
                  <p className="font-semibold text-gray-800 text-sm line-clamp-2 hover:text-blue-600 transition-colors">{p.name}</p>
                </Link>
                <p className="text-blue-600 font-bold mt-1">{formatPrice(p.price)}</p>
                <p className={`text-xs mt-0.5 ${p.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {p.stock > 0 ? `Stok: ${p.stock}` : 'Habis'}
                </p>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button
                  onClick={() => { addItem(p); toast(`${p.name.slice(0, 20)}... ditambahkan!`); }}
                  disabled={p.stock === 0}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 text-white disabled:text-gray-400 text-xs font-bold px-3 py-2 rounded-sm transition-colors">
                  <ShoppingCart className="w-3.5 h-3.5" /> Beli
                </button>
                <button onClick={() => remove(p.id)}
                  className="flex items-center gap-1.5 border border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-300 text-xs font-semibold px-3 py-2 rounded-sm transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
