'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Truck, Package, Printer, CheckCircle, Clock, MapPin } from 'lucide-react';

const pendingShipments = [
  { id: 'ORD001', buyer: 'Budi Santoso', product: 'Wireless Headphones', courier: 'JNE', status: 'ready', address: 'Jakarta Selatan' },
  { id: 'ORD002', buyer: 'Siti Rahayu', product: 'Smartwatch Pro', courier: 'J&T', status: 'processing', address: 'Bandung' },
  { id: 'ORD003', buyer: 'Ahmad Fauzi', product: 'Gaming Keyboard', courier: 'SiCepat', status: 'ready', address: 'Surabaya' },
  { id: 'ORD004', buyer: 'Dewi Lestari', product: 'Leather Sneakers', courier: 'Anteraja', status: 'shipped', address: 'Medan' },
];

const couriers = [
  { name: 'JNE', logo: '📦', active: true },
  { name: 'J&T Express', logo: '🚚', active: true },
  { name: 'SiCepat', logo: '⚡', active: true },
  { name: 'Anteraja', logo: '🏃', active: true },
  { name: 'Pos Indonesia', logo: '📮', active: false },
  { name: 'Ninja Xpress', logo: '🥷', active: false },
];

export default function ShippingPage() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Link href="/admin" className="p-1.5 hover:bg-blue-700 rounded-sm transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-lg font-bold">Manajemen Pengiriman</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Package,      label: 'Siap Kirim',    value: '12', color: 'text-blue-600',  bg: 'bg-blue-50' },
            { icon: Truck,        label: 'Dalam Proses',  value: '8',  color: 'text-amber-600', bg: 'bg-amber-50' },
            { icon: CheckCircle,  label: 'Terkirim',      value: '45', color: 'text-green-600', bg: 'bg-green-50' },
            { icon: Clock,        label: 'Terlambat',     value: '2',  color: 'text-red-600',   bg: 'bg-red-50' },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className="bg-white rounded-sm p-4">
              <div className={`w-9 h-9 ${bg} rounded-sm flex items-center justify-center mb-2`}>
                <Icon className={`w-4.5 h-4.5 ${color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-gray-500 text-xs">{label}</p>
            </div>
          ))}
        </div>

        {/* Bulk print */}
        <div className="bg-white rounded-sm p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Printer className="w-6 h-6 text-blue-600" />
            <div>
              <p className="font-bold text-gray-800">Cetak Resi Massal</p>
              <p className="text-gray-500 text-sm">12 pesanan siap dicetak resinya</p>
            </div>
          </div>
          <button className="bg-blue-600 text-white font-bold text-sm px-5 py-2.5 rounded-sm hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Printer className="w-4 h-4" /> Cetak Semua Resi
          </button>
        </div>

        {/* Shipments table */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4">Daftar Pengiriman</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Order ID</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Pembeli</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Produk</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Kurir</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Tujuan</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {pendingShipments.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-gray-700">{s.id}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{s.buyer}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-[150px] truncate">{s.product}</td>
                    <td className="px-4 py-3">
                      <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-1 rounded-sm">{s.courier}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" /> {s.address}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded-sm ${
                        s.status === 'ready' ? 'bg-green-100 text-green-700' :
                        s.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {s.status === 'ready' ? 'Siap Kirim' : s.status === 'shipped' ? 'Dikirim' : 'Diproses'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="flex items-center gap-1 text-xs text-blue-600 font-semibold hover:underline">
                        <Printer className="w-3 h-3" /> Cetak Resi
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Couriers */}
        <div className="bg-white rounded-sm p-4">
          <h2 className="font-bold text-gray-800 mb-4">Ekspedisi Terintegrasi</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {couriers.map((c) => (
              <div key={c.name} className={`flex flex-col items-center gap-2 p-3 border rounded-sm transition-colors ${
                c.active ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50 opacity-60'
              }`}>
                <span className="text-2xl">{c.logo}</span>
                <p className="text-xs font-semibold text-gray-700 text-center">{c.name}</p>
                <span className={`text-xs px-2 py-0.5 rounded-sm font-medium ${
                  c.active ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'
                }`}>{c.active ? 'Aktif' : 'Nonaktif'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
