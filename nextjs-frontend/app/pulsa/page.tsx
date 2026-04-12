'use client';

import Link from 'next/link';
import { ArrowLeft, Smartphone, Wifi, Zap, Droplets, Shield, Plane, Film } from 'lucide-react';
import { useState } from 'react';

const services = [
  { icon: Smartphone, label: 'Pulsa', color: 'bg-blue-50 text-blue-600' },
  { icon: Wifi,       label: 'Paket Data', color: 'bg-indigo-50 text-indigo-600' },
  { icon: Zap,        label: 'Listrik PLN', color: 'bg-yellow-50 text-yellow-600' },
  { icon: Droplets,   label: 'PDAM Air', color: 'bg-cyan-50 text-cyan-600' },
  { icon: Shield,     label: 'BPJS', color: 'bg-green-50 text-green-600' },
  { icon: Plane,      label: 'Tiket Pesawat', color: 'bg-sky-50 text-sky-600' },
  { icon: Film,       label: 'Tiket Bioskop', color: 'bg-purple-50 text-purple-600' },
  { icon: Smartphone, label: 'TV Kabel', color: 'bg-pink-50 text-pink-600' },
];

const operators = ['Telkomsel', 'Indosat', 'XL', 'Tri', 'Smartfren', 'Axis'];
const denominations = [5000, 10000, 15000, 20000, 25000, 50000, 100000];

export default function PulsaPage() {
  const [phone, setPhone] = useState('');
  const [selected, setSelected] = useState<number | null>(null);

  const formatPrice = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Pulsa, Tagihan & Tiket</h1>
      </div>

      {/* Services grid */}
      <div className="bg-white rounded-sm p-4">
        <div className="grid grid-cols-4 gap-3">
          {services.map(({ icon: Icon, label, color }) => (
            <button key={label} className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-sm transition-colors">
              <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-xs text-gray-600 text-center leading-tight">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pulsa form */}
      <div className="bg-white rounded-sm p-4 space-y-4">
        <h2 className="font-bold text-gray-800">Beli Pulsa</h2>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Nomor HP</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Contoh: 0812-3456-7890"
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400"
          />
        </div>

        {phone.length > 5 && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Operator</label>
            <div className="flex flex-wrap gap-2">
              {operators.map(op => (
                <button key={op} className="px-3 py-1.5 border border-gray-200 rounded-sm text-xs font-medium text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors">
                  {op}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Nominal</label>
          <div className="grid grid-cols-4 gap-2">
            {denominations.map(d => (
              <button
                key={d}
                onClick={() => setSelected(d)}
                className={`py-2.5 rounded-sm text-sm font-semibold border transition-colors ${
                  selected === d ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400'
                }`}
              >
                {formatPrice(d)}
              </button>
            ))}
          </div>
        </div>

        {selected && (
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-sm transition-colors">
            Beli Pulsa {formatPrice(selected)}
          </button>
        )}
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-sm p-4">
        <h2 className="font-bold text-gray-800 mb-3">Transaksi Terakhir</h2>
        <div className="space-y-3">
          {[
            { type: 'Pulsa Telkomsel', amount: 50000, date: '10 Apr 2026', status: 'Berhasil' },
            { type: 'Listrik PLN', amount: 150000, date: '5 Apr 2026', status: 'Berhasil' },
            { type: 'Paket Data XL', amount: 75000, date: '1 Apr 2026', status: 'Berhasil' },
          ].map((t) => (
            <div key={t.type} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-800">{t.type}</p>
                <p className="text-xs text-gray-400">{t.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-800">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(t.amount)}
                </p>
                <span className="text-xs text-green-600 font-semibold">{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
