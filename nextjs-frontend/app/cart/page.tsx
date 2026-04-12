'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import CartItem from '@/components/CartItem';
import api from '@/lib/api';
import { ShoppingBag, ArrowRight, Tag, ChevronRight, Truck } from 'lucide-react';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);

export default function CartPage() {
  const { items, clearCart, totalPrice } = useCartStore();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping = totalPrice() >= 500000 ? 0 : 25000;
  const total = totalPrice() + shipping;

  const handleCheckout = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) { router.push('/login'); return; }
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.post('/orders', {
        items: items.map(i => ({ product_id: i.product.id, quantity: i.quantity })),
      });
      clearCart();
      router.push(`/checkout/confirmation?order_id=${res.data?.data?.id}`);
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Gagal membuat pesanan');
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-sm p-16 text-center">
        <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <p className="text-gray-600 font-semibold text-lg mb-1">Keranjang Belanja Kosong</p>
        <p className="text-gray-400 text-sm mb-6">Yuk, mulai belanja dan temukan produk favoritmu!</p>
        <Link href="/products"
          className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-sm transition-colors">
          Mulai Belanja <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
        <Link href="/" className="hover:text-blue-500">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-700">Keranjang</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Items */}
        <div className="lg:col-span-2 space-y-2">
          <div className="bg-white rounded-sm p-4">
            <h1 className="font-bold text-gray-800 text-lg mb-4">Keranjang Belanja ({items.length} produk)</h1>
            <div className="space-y-3">
              {items.map(item => <CartItem key={item.product.id} item={item} />)}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-3">
          {/* Promo */}
          <div className="bg-white rounded-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-blue-500" />
              <span className="font-semibold text-gray-800 text-sm">Kode Promo</span>
            </div>
            <div className="flex gap-2">
              <input type="text" placeholder="Masukkan kode promo"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
              <button className="px-4 py-2 border border-blue-500 text-blue-500 text-sm font-semibold rounded-sm hover:bg-blue-50 transition-colors">
                Pakai
              </button>
            </div>
          </div>

          {/* Shipping */}
          <div className="bg-white rounded-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <Truck className="w-4 h-4 text-blue-500" />
              <span className="font-semibold text-gray-800 text-sm">Pengiriman</span>
            </div>
            {shipping === 0 ? (
              <p className="text-green-600 text-sm font-semibold">🎉 Gratis Ongkir!</p>
            ) : (
              <p className="text-xs text-gray-500">
                Tambah <span className="text-blue-500 font-semibold">{formatPrice(500000 - totalPrice())}</span> lagi untuk gratis ongkir
              </p>
            )}
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-sm p-4">
            <h2 className="font-semibold text-gray-800 text-sm mb-3">Metode Pembayaran</h2>
            <div className="space-y-2">
              {[
                { id: 'shopkupay', label: '💳 ShopkuPay', desc: 'Saldo: Rp 0', badge: null },
                { id: 'paylater', label: '⚡ PayLater', desc: 'Cicilan 0%', badge: 'POPULER' },
                { id: 'transfer', label: '🏦 Transfer Bank', desc: 'BCA, Mandiri, BNI', badge: null },
                { id: 'cod', label: '📦 COD (Bayar di Tempat)', desc: 'Cek dulu sebelum bayar', badge: 'AMAN' },
              ].map(({ id, label, desc, badge }) => (
                <label key={id} className="flex items-center gap-3 p-2.5 border border-gray-200 rounded-sm cursor-pointer hover:border-blue-400 transition-colors">
                  <input type="radio" name="payment" value={id} defaultChecked={id === 'shopkupay'} className="accent-blue-600" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-800">{label}</span>
                      {badge && <span className="bg-blue-100 text-blue-700 text-xs font-bold px-1.5 py-0.5 rounded-sm">{badge}</span>}
                    </div>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-sm p-4 space-y-3">
            <h2 className="font-bold text-gray-800">Ringkasan Belanja</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Total Harga ({items.length} produk)</span>
                <span>{formatPrice(totalPrice())}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Total Ongkos Kirim</span>
                <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>
                  {shipping === 0 ? 'GRATIS' : formatPrice(shipping)}
                </span>
              </div>
              <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-gray-900">
                <span>Total Tagihan</span>
                <span className="text-blue-500 text-lg">{formatPrice(total)}</span>
              </div>
            </div>

            {error && <p className="text-red-500 text-xs bg-red-50 px-3 py-2 rounded-sm">{error}</p>}

            <button onClick={handleCheckout} disabled={isLoading}
              className="w-full bg-blue-500 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3.5 rounded-sm transition-colors flex items-center justify-center gap-2">
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Memproses...
                </span>
              ) : (
                <>Buat Pesanan ({formatPrice(total)})</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
