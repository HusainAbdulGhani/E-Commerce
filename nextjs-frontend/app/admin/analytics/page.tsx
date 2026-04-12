'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, Eye, ShoppingCart, Users, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const weeklyData = [
  { day: 'Sen', visitors: 320, orders: 12, revenue: 1800000 },
  { day: 'Sel', visitors: 450, orders: 18, revenue: 2400000 },
  { day: 'Rab', visitors: 380, orders: 15, revenue: 2100000 },
  { day: 'Kam', visitors: 520, orders: 22, revenue: 3200000 },
  { day: 'Jum', visitors: 680, orders: 28, revenue: 4100000 },
  { day: 'Sab', visitors: 890, orders: 35, revenue: 5200000 },
  { day: 'Min', visitors: 750, orders: 30, revenue: 4500000 },
];

const topProducts = [
  { name: 'Wireless Headphones', views: 1234, sold: 45, revenue: 58455000 },
  { name: 'Smartwatch Pro', views: 987, sold: 23, revenue: 57477000 },
  { name: 'Gaming Keyboard', views: 756, sold: 38, revenue: 34162000 },
  { name: 'Leather Sneakers', views: 654, sold: 29, revenue: 46371000 },
  { name: 'Desk Lamp', views: 543, sold: 67, revenue: 30083000 },
];

const formatPrice = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export default function AnalyticsPage() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  const maxVisitors = Math.max(...weeklyData.map(d => d.visitors));

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Link href="/admin" className="p-1.5 hover:bg-blue-700 rounded-sm transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-lg font-bold">Analitik Bisnis</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Summary stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Eye,         label: 'Total Pengunjung', value: '14,890', change: '+12.5%', up: true,  color: 'text-blue-600',   bg: 'bg-blue-50' },
            { icon: ShoppingCart, label: 'Total Pesanan',   value: '312',    change: '+8.3%',  up: true,  color: 'text-green-600',  bg: 'bg-green-50' },
            { icon: TrendingUp,  label: 'Pendapatan',       value: 'Rp 23.7jt', change: '+15.2%', up: true, color: 'text-violet-600', bg: 'bg-violet-50' },
            { icon: Users,       label: 'Konversi',         value: '2.1%',   change: '-0.3%',  up: false, color: 'text-amber-600',  bg: 'bg-amber-50' },
          ].map(({ icon: Icon, label, value, change, up, color, bg }) => (
            <div key={label} className="bg-white rounded-sm p-4">
              <div className={`w-9 h-9 ${bg} rounded-sm flex items-center justify-center mb-3`}>
                <Icon className={`w-4.5 h-4.5 ${color}`} />
              </div>
              <p className="text-xl font-bold text-gray-900">{value}</p>
              <p className="text-gray-500 text-xs">{label}</p>
              <div className={`flex items-center gap-1 mt-1 text-xs font-semibold ${up ? 'text-green-600' : 'text-red-500'}`}>
                {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {change} vs minggu lalu
              </div>
            </div>
          ))}
        </div>

        {/* Weekly chart */}
        <div className="bg-white rounded-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Pengunjung 7 Hari Terakhir
            </h2>
            <select className="text-xs border border-gray-200 rounded-sm px-2 py-1 focus:outline-none">
              <option>7 Hari</option>
              <option>30 Hari</option>
              <option>3 Bulan</option>
            </select>
          </div>
          <div className="flex items-end gap-2 h-32">
            {weeklyData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-blue-500 rounded-t-sm hover:bg-blue-600 transition-colors cursor-pointer"
                  style={{ height: `${(d.visitors / maxVisitors) * 100}%` }}
                  title={`${d.visitors} pengunjung`}
                />
                <span className="text-xs text-gray-400">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4">Produk Terlaris</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">Produk</th>
                  <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Dilihat</th>
                  <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Terjual</th>
                  <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Pendapatan</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p, i) => (
                  <tr key={p.name} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-5 h-5 rounded-sm flex items-center justify-center text-xs font-bold ${
                          i === 0 ? 'bg-yellow-100 text-yellow-700' :
                          i === 1 ? 'bg-gray-100 text-gray-600' :
                          i === 2 ? 'bg-amber-100 text-amber-700' : 'bg-gray-50 text-gray-400'
                        }`}>{i + 1}</span>
                        <span className="text-sm font-medium text-gray-800">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-right text-sm text-gray-600">{p.views.toLocaleString()}</td>
                    <td className="py-3 text-right text-sm font-semibold text-gray-800">{p.sold}</td>
                    <td className="py-3 text-right text-sm font-bold text-blue-600">{formatPrice(p.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Engagement metrics */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4">Metrik Engagement</h2>
          <div className="space-y-3">
            {[
              { label: 'Chat Response Rate', value: 98, target: 90, color: 'bg-green-500' },
              { label: 'Pengiriman Tepat Waktu', value: 95, target: 85, color: 'bg-blue-500' },
              { label: 'Rating Toko', value: 96, target: 80, color: 'bg-violet-500' },
              { label: 'Tingkat Konversi', value: 42, target: 50, color: 'bg-amber-500' },
            ].map(({ label, value, target, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 font-medium">{label}</span>
                  <span className={`font-bold ${value >= target ? 'text-green-600' : 'text-amber-600'}`}>{value}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${value}%` }} />
                </div>
                <p className="text-xs text-gray-400 mt-0.5">Target: {target}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
