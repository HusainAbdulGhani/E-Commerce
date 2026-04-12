'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { Order, ApiResponse } from '@/types';
import { ShoppingBag, ArrowLeft, Package, Clock, CheckCircle, Truck, XCircle, Star, RefreshCw, MessageSquare, Shield } from 'lucide-react';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType; desc: string }> = {
  pending:    { label: 'Menunggu Pembayaran', color: 'bg-amber-100 text-amber-700',  icon: Clock,        desc: 'Segera selesaikan pembayaran' },
  processing: { label: 'Dikemas',             color: 'bg-blue-100 text-blue-700',    icon: Package,      desc: 'Penjual sedang memproses pesanan' },
  shipped:    { label: 'Dikirim',             color: 'bg-indigo-100 text-indigo-700', icon: Truck,       desc: 'Paket dalam perjalanan' },
  delivered:  { label: 'Diterima',            color: 'bg-green-100 text-green-700',  icon: CheckCircle,  desc: 'Pesanan telah diterima' },
  cancelled:  { label: 'Dibatalkan',          color: 'bg-red-100 text-red-700',      icon: XCircle,      desc: 'Pesanan dibatalkan' },
};

const tabs = [
  { id: 'all',        label: 'Semua' },
  { id: 'pending',    label: 'Belum Bayar' },
  { id: 'processing', label: 'Dikemas' },
  { id: 'shipped',    label: 'Dikirim' },
  { id: 'delivered',  label: 'Selesai' },
];

export default function OrdersPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!localStorage.getItem('auth_token')) router.push('/login');
  }, [router]);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get<ApiResponse<Order[]>>('/orders').then((r) => r.data),
  });

  const allOrders = data?.data ?? [];
  const orders = activeTab === 'all' ? allOrders : allOrders.filter(o => o.status === activeTab);

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Pesanan Saya</h1>
            <p className="text-gray-500 text-xs">{allOrders.length} total pesanan</p>
          </div>
        </div>
        <button onClick={() => refetch()} className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <RefreshCw className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-sm overflow-x-auto">
        <div className="flex border-b border-gray-100 min-w-max">
          {tabs.map(({ id, label }) => {
            const count = id === 'all' ? allOrders.length : allOrders.filter(o => o.status === id).length;
            return (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}>
                {label}
                {count > 0 && (
                  <span className={`text-xs rounded-full px-1.5 py-0.5 font-bold ${
                    activeTab === id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                  }`}>{count}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {isError && (
        <div className="bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3 rounded-sm">
          Gagal memuat pesanan. Pastikan backend berjalan.
        </div>
      )}

      {!isLoading && orders.length === 0 && (
        <div className="bg-white rounded-sm p-16 text-center">
          <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <p className="text-gray-600 font-semibold text-lg mb-1">Belum ada pesanan</p>
          <p className="text-gray-400 text-sm mb-6">Yuk mulai belanja dan temukan produk favoritmu!</p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-6 py-3 rounded-sm hover:bg-blue-700 transition-colors">
            Mulai Belanja
          </Link>
        </div>
      )}

      <div className="space-y-3">
        {orders.map((order) => {
          const status = statusConfig[order.status] ?? statusConfig.pending;
          const StatusIcon = status.icon;
          return (
            <div key={order.id} className="bg-white rounded-sm overflow-hidden border border-gray-100 hover:border-blue-200 transition-colors">
              {/* Order header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50 bg-gray-50">
                <div className="flex items-center gap-2">
                  <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-sm">MALL</span>
                  <span className="text-xs text-gray-500 font-mono">{order.id.slice(0, 12)}...</span>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-sm ${status.color}`}>
                  <StatusIcon className="w-3.5 h-3.5" />
                  {status.label}
                </span>
              </div>

              {/* Order items */}
              <div className="px-4 py-3">
                {order.order_items && order.order_items.length > 0 ? (
                  <div className="space-y-2">
                    {order.order_items.slice(0, 2).map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-sm flex items-center justify-center text-xl flex-shrink-0">📦</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-800 line-clamp-1">{item.product?.name ?? 'Produk'}</p>
                          <p className="text-xs text-gray-400">x{item.quantity} • {formatPrice(Number(item.unit_price))}</p>
                        </div>
                      </div>
                    ))}
                    {order.order_items.length > 2 && (
                      <p className="text-xs text-gray-400">+{order.order_items.length - 2} produk lainnya</p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">Detail produk tidak tersedia</p>
                )}
              </div>

              {/* Order footer */}
              <div className="px-4 py-3 border-t border-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs text-gray-400">
                      {new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{status.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Total Pesanan</p>
                    <p className="font-bold text-blue-600">{formatPrice(Number(order.total_amount))}</p>
                  </div>
                </div>

                {/* Action buttons based on status */}
                <div className="flex gap-2">
                  {order.status === 'pending' && (
                    <button className="flex-1 bg-blue-600 text-white text-xs font-bold py-2 rounded-sm hover:bg-blue-700 transition-colors">
                      Bayar Sekarang
                    </button>
                  )}
                  {order.status === 'shipped' && (
                    <>
                      <button className="flex-1 bg-blue-600 text-white text-xs font-bold py-2 rounded-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Pesanan Diterima
                      </button>
                      <button className="px-3 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-sm hover:border-blue-400 transition-colors flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5" /> Lacak
                      </button>
                    </>
                  )}
                  {order.status === 'delivered' && (
                    <>
                      <button className="flex-1 border border-blue-600 text-blue-600 text-xs font-bold py-2 rounded-sm hover:bg-blue-50 transition-colors flex items-center justify-center gap-1">
                        <Star className="w-3.5 h-3.5" /> Beri Ulasan
                      </button>
                      <button className="px-3 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-sm hover:border-blue-400 transition-colors flex items-center gap-1">
                        <RefreshCw className="w-3.5 h-3.5" /> Beli Lagi
                      </button>
                    </>
                  )}
                  {(order.status === 'processing' || order.status === 'pending') && (
                    <button className="px-3 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-sm hover:border-blue-400 transition-colors flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" /> Chat Penjual
                    </button>
                  )}
                  {order.status === 'delivered' && (
                    <button className="px-3 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-sm hover:border-blue-400 transition-colors flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5" /> Ajukan Komplain
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
