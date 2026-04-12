'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { ApiResponse, PaginatedData, Product, Category } from '@/types';
import ProductCard from '@/components/ProductCard';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import { Search, X, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';

function ProductsContent() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') ?? '');
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const t = setTimeout(() => { setDebouncedSearch(search); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => { setPage(1); }, [selectedCategory, sortBy]);

  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get<ApiResponse<Category[]>>('/categories').then(r => r.data),
    staleTime: Infinity,
  });
  const categories = catData?.data ?? [];

  const queryParams = new URLSearchParams({ per_page: '20', page: String(page) });
  if (debouncedSearch) queryParams.set('name', debouncedSearch);
  if (selectedCategory) queryParams.set('category_id', selectedCategory);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', debouncedSearch, selectedCategory, page],
    queryFn: () => api.get<ApiResponse<PaginatedData<Product>>>(`/products?${queryParams}`).then(r => r.data),
  });

  let products = data?.data?.data ?? [];
  const lastPage = data?.data?.last_page ?? 1;
  const total = data?.data?.total ?? 0;

  if (sortBy === 'price-asc') products = [...products].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') products = [...products].sort((a, b) => b.price - a.price);
  if (sortBy === 'name') products = [...products].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
      {/* Header */}
      <div className="bg-white rounded-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Cari produk..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-9 py-2.5 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-9 pr-4 py-2.5 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400 appearance-none bg-white min-w-[150px]">
                <option value="">Semua Kategori</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2.5 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400 appearance-none bg-white min-w-[130px]">
              <option value="default">Terbaru</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
              <option value="name">Nama A-Z</option>
            </select>
          </div>
        </div>

        {/* Active filters */}
        {(search || selectedCategory) && (
          <div className="flex flex-wrap gap-2 mt-3">
            {search && (
              <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-medium px-3 py-1 rounded-full">
                &quot;{search}&quot; <button onClick={() => setSearch('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedCategory && (
              <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-medium px-3 py-1 rounded-full">
                {categories.find(c => c.id === selectedCategory)?.name}
                <button onClick={() => setSelectedCategory('')}><X className="w-3 h-3" /></button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results info */}
      <p className="text-sm text-gray-500 px-1">{total} produk ditemukan</p>

      {/* Grid */}
      {isLoading && <LoadingSkeleton count={20} />}

      {isError && (
        <div className="bg-white rounded-sm p-12 text-center">
          <p className="text-4xl mb-3">⚠️</p>
          <p className="text-gray-600 font-semibold">Gagal memuat produk</p>
          <p className="text-gray-400 text-sm mt-1">Pastikan backend sudah berjalan</p>
        </div>
      )}

      {!isLoading && !isError && products.length === 0 && (
        <div className="bg-white rounded-sm p-12 text-center">
          <p className="text-5xl mb-3">🔍</p>
          <p className="text-gray-600 font-semibold text-lg">Produk tidak ditemukan</p>
          <p className="text-gray-400 text-sm mt-1">Coba kata kunci atau filter lain</p>
          <button onClick={() => { setSearch(''); setSelectedCategory(''); }}
            className="mt-4 text-blue-500 text-sm font-medium hover:underline">
            Hapus semua filter
          </button>
        </div>
      )}

      {!isLoading && products.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}

      {/* Pagination */}
      {lastPage > 1 && (
        <div className="flex items-center justify-center gap-1 pt-4">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="p-2 border border-gray-200 bg-white rounded-sm hover:border-blue-400 disabled:opacity-40 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: Math.min(lastPage, 7) }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-9 h-9 text-sm font-semibold rounded-sm transition-colors border ${
                p === page ? 'bg-blue-500 text-white border-blue-500' : 'bg-white border-gray-200 text-gray-600 hover:border-blue-400'
              }`}>
              {p}
            </button>
          ))}
          <button onClick={() => setPage(p => Math.min(lastPage, p + 1))} disabled={page === lastPage}
            className="p-2 border border-gray-200 bg-white rounded-sm hover:border-blue-400 disabled:opacity-40 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-4"><LoadingSkeleton count={20} /></div>}>
      <ProductsContent />
    </Suspense>
  );
}
