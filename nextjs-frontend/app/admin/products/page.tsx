'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { ApiResponse, PaginatedData, Product } from '@/types';
import {
  ArrowLeft, Plus, Pencil, Trash2, Search, Upload,
  ToggleLeft, ToggleRight, Package, AlertTriangle, Download
} from 'lucide-react';
import { toast } from '@/components/Toast';

const formatPrice = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export default function AdminProductsPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products-all'],
    queryFn: () => api.get<ApiResponse<PaginatedData<Product>>>('/products?per_page=100').then(r => r.data),
  });

  const deleteProduct = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/products/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-products-all'] });
      toast('Produk berhasil dihapus', 'success');
      setDeletingId(null);
    },
    onError: () => toast('Gagal menghapus produk', 'error'),
  });

  const allProducts = data?.data?.data ?? [];
  const filtered = allProducts.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'active') return matchSearch && p.stock > 0;
    if (activeTab === 'outofstock') return matchSearch && p.stock === 0;
    if (activeTab === 'lowstock') return matchSearch && p.stock > 0 && p.stock <= 5;
    return matchSearch;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const selectAll = () => {
    setSelectedIds(selectedIds.length === filtered.length ? [] : filtered.map(p => p.id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="p-1.5 hover:bg-blue-700 rounded-sm transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold">Manajemen Produk</h1>
              <p className="text-blue-200 text-xs">{allProducts.length} total produk</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-2 rounded-sm transition-colors">
              <Upload className="w-3.5 h-3.5" /> Mass Upload
            </button>
            <Link href="/admin/products/new"
              className="flex items-center gap-1.5 bg-white text-blue-600 text-xs font-bold px-3 py-2 rounded-sm hover:bg-blue-50 transition-colors">
              <Plus className="w-3.5 h-3.5" /> Tambah Produk
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Total Produk',   value: allProducts.length,                                    color: 'text-blue-600',  bg: 'bg-blue-50',  tab: 'all' },
            { label: 'Aktif',          value: allProducts.filter(p => p.stock > 0).length,           color: 'text-green-600', bg: 'bg-green-50', tab: 'active' },
            { label: 'Stok Menipis',   value: allProducts.filter(p => p.stock > 0 && p.stock <= 5).length, color: 'text-amber-600', bg: 'bg-amber-50', tab: 'lowstock' },
            { label: 'Habis',          value: allProducts.filter(p => p.stock === 0).length,         color: 'text-red-600',   bg: 'bg-red-50',   tab: 'outofstock' },
          ].map(({ label, value, color, bg, tab }) => (
            <button key={label} onClick={() => setActiveTab(tab)}
              className={`bg-white rounded-sm p-4 text-left hover:shadow-md transition-all ${activeTab === tab ? 'ring-2 ring-blue-500' : ''}`}>
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-gray-500 text-sm">{label}</p>
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-sm p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Cari produk..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
            </div>
            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{selectedIds.length} dipilih</span>
                <button className="flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 text-xs font-semibold px-3 py-2 rounded-sm hover:bg-red-100 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Hapus Terpilih
                </button>
                <button className="flex items-center gap-1.5 bg-amber-50 text-amber-600 border border-amber-200 text-xs font-semibold px-3 py-2 rounded-sm hover:bg-amber-100 transition-colors">
                  <ToggleLeft className="w-3.5 h-3.5" /> Nonaktifkan
                </button>
              </div>
            )}
            <button className="flex items-center gap-1.5 border border-gray-200 text-gray-600 text-xs font-semibold px-3 py-2 rounded-sm hover:border-blue-400 transition-colors">
              <Download className="w-3.5 h-3.5" /> Export Excel
            </button>
          </div>
        </div>

        {/* Mass Upload info */}
        <div className="bg-blue-50 border border-blue-200 rounded-sm p-4 flex items-start gap-3">
          <Upload className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-blue-800 text-sm">Mass Upload Produk</p>
            <p className="text-blue-600 text-xs mt-0.5">Upload ratusan produk sekaligus menggunakan template Excel. Hemat waktu untuk toko dengan banyak SKU.</p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button className="bg-white text-blue-600 border border-blue-300 text-xs font-semibold px-3 py-1.5 rounded-sm hover:bg-blue-50 transition-colors">
              Download Template
            </button>
            <button className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-sm hover:bg-blue-700 transition-colors">
              Upload File
            </button>
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="bg-white rounded-sm p-12 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="bg-white rounded-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <input type="checkbox" checked={selectedIds.length === filtered.length && filtered.length > 0}
                        onChange={selectAll} className="accent-blue-600" />
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Produk</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Kategori</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Harga</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Stok</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((product) => (
                    <tr key={product.id} className={`hover:bg-gray-50 transition-colors ${selectedIds.includes(product.id) ? 'bg-blue-50' : ''}`}>
                      <td className="px-4 py-3">
                        <input type="checkbox" checked={selectedIds.includes(product.id)}
                          onChange={() => toggleSelect(product.id)} className="accent-blue-600" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-sm overflow-hidden bg-gray-100 flex-shrink-0">
                            {product.image_url ? (
                              <Image src={product.image_url} alt={product.name} fill className="object-cover" />
                            ) : (
                              <div className="flex items-center justify-center h-full text-lg">📦</div>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-800 line-clamp-1 max-w-[180px]">{product.name}</p>
                            <p className="text-xs text-gray-400 font-mono">{product.id.slice(0, 8)}...</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs bg-blue-100 text-blue-700 font-medium px-2 py-0.5 rounded-sm">
                          {product.category?.name ?? '—'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-bold text-blue-600 text-sm">{formatPrice(product.price)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${
                            product.stock === 0 ? 'text-red-500' :
                            product.stock <= 5 ? 'text-amber-500' : 'text-green-600'
                          }`}>{product.stock}</span>
                          {product.stock <= 5 && product.stock > 0 && (
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          {product.stock > 0 ? (
                            <><ToggleRight className="w-5 h-5 text-green-500" /><span className="text-xs text-green-600 font-medium">Aktif</span></>
                          ) : (
                            <><ToggleLeft className="w-5 h-5 text-gray-400" /><span className="text-xs text-gray-400">Nonaktif</span></>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Link href={`/admin/products/${product.id}/edit`}
                            className="p-1.5 rounded-sm hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => {
                              if (confirm(`Hapus "${product.name}"?`)) {
                                setDeletingId(product.id);
                                deleteProduct.mutate(product.id);
                              }
                            }}
                            disabled={deletingId === product.id}
                            className="p-1.5 rounded-sm hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">Tidak ada produk ditemukan</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
