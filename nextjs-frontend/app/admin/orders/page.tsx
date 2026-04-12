'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { ApiResponse, PaginatedData, Order } from '@/types';
import {
  ArrowLeft, Clock, Package, Truck, CheckCircle, XCircle,
  ChevronDown, Printer, Search, RefreshCw, RotateCcw, Filter
} from 'lucide-react';
import { toast } from '@/components/Toast';

const formatPrice = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending:    { label: 'Menunggu',    color: 'bg-amber-100 text-amber-700',   icon: Clock },
  processing: { label: 'Dikemas',     color: 'bg-blue-100 text-blue-700',     icon: Package },
  shipped:    { label: 'Dikirim',     color: 'bg-indigo-100 text-indigo-700', icon: Truck },
  delivered:  { label: 'Selesai',     color: 'bg-green-100 text-green-700',   icon: CheckCircle },
  cancelled:  { label: 'Dibatalkan',  color: 'bg-red-100 text-red-700',       icon: XCircle },
};

const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const tabs = [
  { id: 'all',        label: 'Semua' },
  { id: 'pending',    label: 'Belum Bayar' },
  { id: 'processing', label: 'Dikemas' },
  { id: 'shipped',    label: 'Dikirim' },
  { id: 'delivered',  label: 'Selesai' },
  { id: 'cancelled',  label: 'Dibatalkan' },
  { id: 'return',     label: 'Pengembalian' },
];

export default function AdminOrdersPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['admin-orders-all'],
    queryFn: () => api.get<ApiResponse<PaginatedData<Order>>>('/admin/orders?per_page=100').then(r => r.data),
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.put(`/admin/orders/${id}/status`, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-orders-all'] });
      toast('Status pesanan diperbarui', 'success');
      setUpdatingId(null);
    },
    onError: () => toast('Gagal memperbarui status', 'error'),
  });

  const allOrders = data?.data?.data ?? [];
  const filtered = allOrders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all' || activeTab === 'return') return matchSearch;
    return matchSearch && o.status === activeTab;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  // Dummy return requests
  const returnRequests = [
    { id: 'RET001', buyer: 'Budi S.', product: 'Wireless Headphones', reason: 'Barang tidak sesuai deskripsi', status: 'pending', amount: 1299000 },
    { id: 'RET002', buyer: 'Siti R.', product: 'Smartwatch Pro', reason: 'Barang rusak saat diterima', status: 'reviewing', amount: 2499000 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="p-1.5 hover:bg-blue-700 rounded-sm transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold">Manajemen Pesanan</h1>
              <p className="text-blue-200 text-xs">{allOrders.length} total pesanan</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => refetch()} className="p-2 bg-white/20 hover:bg-white/30 rounded-sm transition-colors">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-1.5 bg-white text-blue-600 text-xs font-bold px-3 py-2 rounded-sm hover:bg-blue-50 transition-colors">
              <Printer className="w-3.5 h-3.5" /> Cetak Massal
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {statuses.map(s => {
            const count = allOrders.filter(o => o.status === s).length;
            const cfg = statusConfig[s];
            const Icon = cfg.icon;
            return (
              <button key={s} onClick={() => setActiveTab(s)}
                className={`bg-white rounded-sm p-3 text-center hover:shadow-md transition-all ${activeTab === s ? 'ring-2 ring-blue-500' : ''}`}>
                <Icon className={`w-5 h-5 mx-auto mb-1 ${cfg.color.split(' ')[1]}`} />
                <p className="text-lg font-bold text-gray-900">{count}</p>
                <p className="text-xs text-gray-500">{cfg.label}</p>
              </button>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-sm overflow-x-auto">
          <div className="flex border-b border-gray-100 min-w-max">
            {tabs.map(({ id, label }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}>
                {label}
                {id !== 'all' && id !== 'return' && (
                  <span className="ml-1.5 text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">
                    {allOrders.filter(o => o.status === id).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="p-4">
            {activeTab === 'return' ? (
              /* Return management */
              <div className="space-y-3">
                <div className="bg-amber-50 border border-amber-200 rounded-sm p-3">
                  <p className="text-amber-800 text-sm font-medium">⚠️ {returnRequests.length} permintaan pengembalian menunggu ditinjau</p>
                </div>
                {returnRequests.map((r) => (
                  <div key={r.id} className="border border-gray-200 rounded-sm p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{r.buyer} — {r.product}</p>
                        <p className="text-gray-500 text-xs mt-0.5">Alasan: {r.reason}</p>
                        <p className="text-blue-600 font-bold text-sm mt-1">
                          {formatPrice(r.amount)}
                        </p>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-sm ${
                        r.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {r.status === 'pending' ? 'Menunggu' : 'Ditinjau'}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-green-600 text-white text-xs font-bold py-2 rounded-sm hover:bg-green-700 transition-colors">
                        ✓ Setujui Pengembalian
                      </button>
                      <button className="flex-1 border border-red-300 text-red-600 text-xs font-bold py-2 rounded-sm hover:bg-red-50 transition-colors">
                        ✗ Tolak
                      </button>
                      <button className="px-3 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-sm hover:border-blue-400 transition-colors">
                        Lihat Bukti Video
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Orders table */
              <>
                <div className="flex gap-3 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Cari ID pesanan..." value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
                  </div>
                  <button className="flex items-center gap-1.5 border border-gray-200 text-gray-600 text-xs font-semibold px-3 py-2 rounded-sm hover:border-blue-400 transition-colors">
                    <Filter className="w-3.5 h-3.5" /> Filter
                  </button>
                  {selectedIds.length > 0 && (
                    <button className="flex items-center gap-1.5 bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-sm hover:bg-blue-700 transition-colors">
                      <Printer className="w-3.5 h-3.5" /> Cetak {selectedIds.length} Resi
                    </button>
                  )}
                </div>

                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                          <th className="px-4 py-3 text-left">
                            <input type="checkbox"
                              checked={selectedIds.length === filtered.length && filtered.length > 0}
                              onChange={() => setSelectedIds(selectedIds.length === filtered.length ? [] : filtered.map(o => o.id))}
                              className="accent-blue-600" />
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Order ID</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Tanggal</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Item</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Update Status</th>
                          <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {filtered.map((order) => {
                          const s = statusConfig[order.status] ?? statusConfig.pending;
                          const StatusIcon = s.icon;
                          return (
                            <tr key={order.id} className={`hover:bg-gray-50 transition-colors ${selectedIds.includes(order.id) ? 'bg-blue-50' : ''}`}>
                              <td className="px-4 py-3">
                                <input type="checkbox" checked={selectedIds.includes(order.id)}
                                  onChange={() => toggleSelect(order.id)} className="accent-blue-600" />
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-mono text-xs text-gray-700">{order.id.slice(0, 10)}...</span>
                              </td>
                              <td className="px-4 py-3 text-xs text-gray-500">
                                {new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                              </td>
                              <td className="px-4 py-3 text-xs text-gray-600">
                                {order.order_items?.length ?? 0} item
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-bold text-blue-600 text-sm">{formatPrice(Number(order.total_amount))}</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-sm ${s.color}`}>
                                  <StatusIcon className="w-3 h-3" /> {s.label}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="relative">
                                  <select
                                    value={order.status}
                                    onChange={(e) => {
                                      setUpdatingId(order.id);
                                      updateStatus.mutate({ id: order.id, status: e.target.value });
                                    }}
                                    disabled={updatingId === order.id}
                                    className="appearance-none pl-3 pr-7 py-1.5 text-xs border border-gray-200 rounded-sm focus:outline-none focus:border-blue-400 bg-white cursor-pointer disabled:opacity-50 min-w-[120px]">
                                    {statuses.map(s => (
                                      <option key={s} value={s}>{statusConfig[s].label}</option>
                                    ))}
                                  </select>
                                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-1">
                                  <button className="p-1.5 hover:bg-blue-50 rounded-sm text-gray-400 hover:text-blue-600 transition-colors" title="Cetak Resi">
                                    <Printer className="w-3.5 h-3.5" />
                                  </button>
                                  <button className="p-1.5 hover:bg-amber-50 rounded-sm text-gray-400 hover:text-amber-600 transition-colors" title="Lacak Pengiriman">
                                    <Truck className="w-3.5 h-3.5" />
                                  </button>
                                  <button className="p-1.5 hover:bg-red-50 rounded-sm text-gray-400 hover:text-red-500 transition-colors" title="Proses Retur">
                                    <RotateCcw className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    {filtered.length === 0 && (
                      <div className="text-center py-12 text-gray-400">
                        <Package className="w-12 h-12 mx-auto mb-3 text-gray-200" />
                        <p>Tidak ada pesanan ditemukan</p>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
