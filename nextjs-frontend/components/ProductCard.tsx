'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { ShoppingCart, Star } from 'lucide-react';
import { toast } from './Toast';

interface ProductCardProps {
  product: Product;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="group bg-white rounded-sm overflow-hidden hover:shadow-lg transition-shadow duration-200 border border-transparent hover:border-blue-200">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-300 text-4xl">📦</div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-700 text-xs font-bold px-3 py-1 rounded-sm">Habis</span>
            </div>
          )}
          {product.stock > 0 && product.stock <= 5 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-sm">
              Sisa {product.stock}
            </span>
          )}
          {product.stock > 10 && (
            <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-sm flex items-center gap-0.5">
              ⚡ Kilat
            </span>
          )}
        </div>
      </Link>

      <div className="p-2.5">
        <Link href={`/products/${product.id}`}>
          <p className="text-sm text-gray-800 line-clamp-2 leading-snug mb-1.5 hover:text-blue-500 transition-colors min-h-[2.5rem]">
            {product.name}
          </p>
        </Link>

        <p className="text-blue-500 font-bold text-base mb-1">{formatPrice(product.price)}</p>
        <p className="text-xs text-amber-500 font-medium mb-1">🪙 +{Math.floor(product.price / 10000)} Koin</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-xs text-gray-400">| {Math.floor(Math.random() * 500 + 50)} sold</span>
          </div>
        </div>

        <button
          onClick={() => { addItem(product); toast(`${product.name.slice(0, 20)}... added!`); }}
          disabled={product.stock === 0}
          className="w-full mt-2.5 flex items-center justify-center gap-1.5 bg-blue-500 hover:bg-blue-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white disabled:text-gray-400 text-xs font-semibold py-2 rounded-sm transition-colors"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          {product.stock === 0 ? 'Habis' : '+ Keranjang'}
        </button>
      </div>
    </div>
  );
}
