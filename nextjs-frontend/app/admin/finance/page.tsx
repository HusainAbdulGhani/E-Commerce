'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { ApiResponse, PaginatedData, Order } from '@/types';
import { ArrowLeft, Wallet, TrendingUp, Download, Banknote, FileText, CreditCard, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const formatPrice = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export default function FinancePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('income');

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  const { data: ordersData } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => api.get<ApiResponse<PaginatedData<Order>>>('/admin/orders?per_page=100').then(r => r.data),
  });

  const orders = ordersData?.data?.data ?? [];
  const totalRevenue = orders.reduce((s, o) => s + Number(o.total_amount), 0);
  const adminFee = totalRevenue * 0.02;
  const adsFee = 150000;
  const netIncome = totalRevenue - adminFee - adsFee;

  const transactions = orders.slice(0, 10).map(o => ({
    id: o.id,
    type: 'income',
    desc: `Pesanan ${o.id.slice(0, 8)}`,
    amount: Number(o.total_amount),
    date: o.created_at,
    status: o.status,
  }));

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Link href="/admin" className="p-1.5 hover:bg-blue-700 rounded-sm transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-lg font-bold">Keuangan & Akuntansi</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Balance cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-sm p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-5 h-5" />
              <span className="text-sm font-semibold">Saldo Penjual</span>
            </div>
            <p className="text-3xl font-extrabold">{formatPrice(netIncome)}</p>
            <p className="text-blue-200 text-xs mt-1">Siap ditarik ke rekening</p>
            <button className="mt-3 bg-white text-blue-600 text-xs font-bold px-4 py-2 rounded-sm hover:bg-blue-50 transition-colors">
              Tarik Dana
            </button>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-sm p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-semibold">Total Pendapatan</span>
            </div>
            <p className="text-3xl font-extrabold">{formatPrice(totalRevenue)}</p>
            <p className="text-green-200 text-xs mt-1">Sebelum potongan</p>
            <div className="flex items-center gap-1 mt-3 text-green-200 text-xs">
              <ArrowUpRight className="w-3.5 h-3.5" /> +15.2% vs bulan lalu
            </div>
          </div>
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-sm p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-5 h-5" />
              <span className="text-sm font-semibold">Dana Cepat</span>
            </div>
            <p className="text-3xl font-extrabold">{formatPrice(netIncome * 0.8)}</p>
            <p className="text-amber-200 text-xs mt-1">80% dari saldo tersedia</p>
            <button className="mt-3 bg-white text-amber-600 text-xs font-bold px-4 py-2 rounded-sm hover:bg-amber-50 transition-colors">
              Cairkan Sekarang
            </button>
          </div>
        </div>

        {/* Fee breakdown */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4">Rincian Penghasilan</h2>
          <div className="space-y-3">
            {[
              { label: 'Total Penjualan', amount: totalRevenue, type: 'income' },
              { label: 'Biaya Admin Shopku (2%)', amount: -adminFee, type: 'expense' },
              { label: 'Biaya Iklan (Shopku Ads)', amount: -adsFee, type: 'expense' },
            ].map(({ label, amount, type }) => (
              <div key={label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-2">
                  {type === 'income' ? (
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                  <span className="text-sm text-gray-700">{label}</span>
                </div>
                <span className={`font-bold text-sm ${type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                  {type === 'expense' ? '-' : '+'}{formatPrice(Math.abs(amount))}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2 border-t-2 border-gray-200">
              <span className="font-bold text-gray-800">Penghasilan Bersih</span>
              <span className="font-extrabold text-blue-600 text-lg">{formatPrice(netIncome)}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-sm">
          <div className="flex border-b border-gray-100">
            {[
              { id: 'income', label: 'Riwayat Transaksi' },
              { id: 'withdraw', label: 'Riwayat Penarikan' },
              { id: 'tax', label: 'Laporan Pajak' },
            ].map(({ id, label }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}>
                {label}
              </button>
            ))}
          </div>

          <div className="p-4">
            {activeTab === 'income' && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Transaksi</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Tanggal</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Jumlah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <p className="text-sm font-medium text-gray-800">{t.desc}</p>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          {new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-sm ${
                            t.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            t.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>{t.status}</span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="font-bold text-green-600 text-sm">+{formatPrice(t.amount)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'tax' && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-sm p-4">
                  <p className="font-semibold text-blue-800 text-sm mb-1">📋 Laporan Pajak Usaha</p>
                  <p className="text-blue-600 text-xs">Download data transaksi untuk keperluan pelaporan pajak SPT Tahunan</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {['Q1 2026 (Jan-Mar)', 'Q4 2025 (Okt-Des)', 'Q3 2025 (Jul-Sep)'].map(period => (
                    <div key={period} className="border border-gray-200 rounded-sm p-4 flex items-center justify-between hover:border-blue-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-blue-600" />
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">{period}</p>
                          <p className="text-gray-400 text-xs">Laporan Pajak</p>
                        </div>
                      </div>
                      <button className="flex items-center gap-1 text-blue-600 text-xs font-semibold hover:underline">
                        <Download className="w-3.5 h-3.5" /> Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'withdraw' && (
              <div className="space-y-3">
                <button className="flex items-center gap-2 bg-blue-600 text-white font-bold text-sm px-5 py-2.5 rounded-sm hover:bg-blue-700 transition-colors">
                  <Banknote className="w-4 h-4" /> Tarik Dana Sekarang
                </button>
                <div className="text-center py-8 text-gray-400">
                  <Wallet className="w-12 h-12 mx-auto mb-3 text-gray-200" />
                  <p>Belum ada riwayat penarikan</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
