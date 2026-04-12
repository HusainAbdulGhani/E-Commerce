'use client';

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { ApiResponse, PaginatedData, Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { ShoppingCart, ArrowLeft, Star, Shield, Truck, RefreshCw, Store, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@/components/Toast';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const addItem = useCartStore((state) => state.addItem);
  const [qty, setQty] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => api.get<ApiResponse<Product>>(`/products/${id}`).then(r => r.data),
  });

  const { data: relatedData } = useQuery({
    queryKey: ['products-related', data?.data?.category_id],
    queryFn: () => api.get<ApiResponse<PaginatedData<Product>>>(`/products?category_id=${data?.data?.category_id}&per_page=6`).then(r => r.data),
    enabled: !!data?.data?.category_id,
  });

  if (isError) notFound();
  const product = data?.data;
  const related = (relatedData?.data?.data ?? []).filter(p => p.id !== id).slice(0, 5);

  if (isLoading) return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="animate-pulse bg-white rounded-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-square bg-gray-200 rounded-sm" />
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 rounded w-3/4" />
            <div className="h-10 bg-gray-200 rounded w-1/3" />
            <div className="h-20 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-xs text-gray-500">
        <Link href="/" className="hover:text-blue-500">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/products" className="hover:text-blue-500">Products</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-700 line-clamp-1">{product.name}</span>
      </div>

      {/* Main */}
      <div className="bg-white rounded-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative aspect-square bg-gray-50 rounded-sm overflow-hidden">
            {product.image_url ? (
              <Image src={product.image_url} alt={product.name} fill className="object-cover" />
            ) : (
              <div className="flex items-center justify-center h-full text-6xl">📦</div>
            )}
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-white text-gray-800 font-bold px-6 py-2 rounded-sm text-lg">Habis Terjual</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-4">
            {product.category && (
              <Link href={`/products?category=${product.category_id}`}
                className="text-xs text-blue-500 hover:underline">{product.category.name}</Link>
            )}

            <h1 className="text-xl font-semibold text-gray-800 leading-snug">{product.name}</h1>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}
                <span className="text-sm text-gray-500 ml-1">4.8</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500">1.2rb Terjual</span>
            </div>

            <div className="bg-blue-50 rounded-sm px-4 py-3">
              <p className="text-3xl font-bold text-blue-500">{formatPrice(product.price)}</p>
            </div>

            {product.description && (
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Deskripsi Produk</p>
                <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Stok:</span>
              <span className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                {product.stock > 0 ? `${product.stock} tersedia` : 'Habis'}
              </span>
            </div>

            {/* Quantity */}
            {product.stock > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">Jumlah:</span>
                <div className="flex items-center border border-gray-200 rounded-sm">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg">−</button>
                  <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors text-lg">+</button>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => { addItem(product, qty); toast(`${product.name.slice(0, 25)}... ditambahkan!`); }}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-blue-500 text-blue-500 hover:bg-blue-50 disabled:border-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed font-bold py-3 rounded-sm transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                + Keranjang
              </button>
              <button
                onClick={() => { addItem(product, qty); toast('Menuju checkout...'); }}
                disabled={product.stock === 0}
                className="flex-1 bg-blue-500 hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-bold py-3 rounded-sm transition-colors"
              >
                Beli Sekarang
              </button>
            </div>

            {/* Guarantees */}
            <div className="border-t border-gray-100 pt-4 grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: 'Gratis Ongkir' },
                { icon: Shield, label: 'Pembayaran Aman' },
                { icon: RefreshCw, label: 'Garansi 30 Hari' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1 text-center">
                  <Icon className="w-5 h-5 text-blue-500" />
                  <span className="text-xs text-gray-500">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Shop info */}
      <div className="bg-white rounded-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Store className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <p className="font-semibold text-gray-800">Shopku Official Store</p>
            <p className="text-xs text-gray-400">Online • Respon cepat</p>
          </div>
        </div>
        <Link href="/products" className="border border-blue-500 text-blue-500 text-sm font-semibold px-4 py-2 rounded-sm hover:bg-blue-50 transition-colors">
          Kunjungi Toko
        </Link>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-blue-500 rounded-full inline-block" />
            Produk Serupa
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {related.map((p) => (
              <div key={p.id} className="group bg-white border border-gray-100 rounded-sm overflow-hidden hover:shadow-md hover:border-blue-200 transition-all">
                <Link href={`/products/${p.id}`}>
                  <div className="relative aspect-square bg-gray-50">
                    {p.image_url && <Image src={p.image_url} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />}
                  </div>
                  <div className="p-2">
                    <p className="text-xs text-gray-700 line-clamp-2">{p.name}</p>
                    <p className="text-blue-500 font-bold text-sm mt-1">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
