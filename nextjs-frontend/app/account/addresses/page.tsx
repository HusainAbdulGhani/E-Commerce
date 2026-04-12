'use client';

import Link from 'next/link';
import { ArrowLeft, MapPin, Plus, Pencil, Trash2, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const initialAddresses = [
  { id: 1, label: 'Rumah', name: 'Husain Abdul Ghani', phone: '0812-3456-7890', address: 'Jl. Merdeka No. 10, RT 05/RW 03', city: 'Jakarta Selatan', province: 'DKI Jakarta', zip: '12345', isMain: true },
  { id: 2, label: 'Kantor', name: 'Husain Abdul Ghani', phone: '0812-3456-7890', address: 'Jl. Sudirman Kav. 52-53, Gedung BRI Tower Lt. 12', city: 'Jakarta Pusat', province: 'DKI Jakarta', zip: '10220', isMain: false },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [showForm, setShowForm] = useState(false);

  const setMain = (id: number) => {
    setAddresses(prev => prev.map(a => ({ ...a, isMain: a.id === id })));
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Daftar Alamat</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-sm hover:bg-blue-700 transition-colors">
          <Plus className="w-3.5 h-3.5" /> Tambah Alamat
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-sm p-5 border-2 border-blue-300">
          <h2 className="font-bold text-gray-800 mb-4">Alamat Baru</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Label Alamat', placeholder: 'Rumah / Kantor / Kos', name: 'label' },
              { label: 'Nama Penerima', placeholder: 'Nama lengkap', name: 'name' },
              { label: 'Nomor HP', placeholder: '08xx-xxxx-xxxx', name: 'phone' },
              { label: 'Kode Pos', placeholder: '12345', name: 'zip' },
            ].map(({ label, placeholder, name }) => (
              <div key={name}>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
                <input type="text" placeholder={placeholder}
                  className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Alamat Lengkap</label>
              <textarea rows={3} placeholder="Nama jalan, nomor rumah, RT/RW..."
                className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400 resize-none" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="bg-blue-600 text-white font-bold text-sm px-5 py-2.5 rounded-sm hover:bg-blue-700 transition-colors">
              Simpan Alamat
            </button>
            <button onClick={() => setShowForm(false)}
              className="border border-gray-200 text-gray-600 font-semibold text-sm px-5 py-2.5 rounded-sm hover:bg-gray-50 transition-colors">
              Batal
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {addresses.map((addr) => (
          <div key={addr.id} className={`bg-white rounded-sm p-4 border-2 transition-colors ${addr.isMain ? 'border-blue-500' : 'border-gray-100'}`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-sm">{addr.label}</span>
                {addr.isMain && (
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-sm flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Utama
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 hover:bg-blue-50 rounded-sm text-gray-400 hover:text-blue-600 transition-colors">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => setAddresses(prev => prev.filter(a => a.id !== addr.id))}
                  className="p-1.5 hover:bg-red-50 rounded-sm text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="font-semibold text-gray-800 text-sm">{addr.name}</p>
            <p className="text-gray-500 text-xs">{addr.phone}</p>
            <div className="flex items-start gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600 text-xs">{addr.address}, {addr.city}, {addr.province} {addr.zip}</p>
            </div>
            {!addr.isMain && (
              <button onClick={() => setMain(addr.id)}
                className="mt-3 text-blue-600 text-xs font-semibold border border-blue-300 px-3 py-1.5 rounded-sm hover:bg-blue-50 transition-colors">
                Jadikan Alamat Utama
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
