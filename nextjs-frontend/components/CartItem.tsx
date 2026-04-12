'use client';

import Image from 'next/image';
import { CartItem as CartItemType } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { Minus, Plus, Trash2 } from 'lucide-react';

interface CartItemProps { item: CartItemType; }

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="relative w-20 h-20 rounded-sm overflow-hidden bg-gray-50 flex-shrink-0 border border-gray-100">
        {item.product.image_url ? (
          <Image src={item.product.image_url} alt={item.product.name} fill className="object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-2xl">📦</div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-800 line-clamp-2 leading-snug">{item.product.name}</p>
        <p className="text-blue-500 font-bold mt-1">{formatPrice(item.product.price)}</p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border border-gray-200 rounded-sm">
            <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <p className="font-bold text-gray-800 text-sm">{formatPrice(item.product.price * item.quantity)}</p>
            <button onClick={() => removeItem(item.product.id)}
              className="text-gray-300 hover:text-red-500 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
