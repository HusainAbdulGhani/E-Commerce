'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Users, Plus, Shield, MessageSquare, Package, Wallet, Pencil, Trash2, CheckCircle, XCircle } from 'lucide-react';

const roleConfig = {
  chat:    { label: 'Admin Chat',     icon: MessageSquare, color: 'bg-blue-100 text-blue-700',   perms: ['Balas Chat', 'Lihat Pesanan'] },
  gudang:  { label: 'Admin Gudang',   icon: Package,       color: 'bg-green-100 text-green-700', perms: ['Cetak Resi', 'Update Stok', 'Lihat Pesanan'] },
  finance: { label: 'Admin Keuangan', icon: Wallet,        color: 'bg-amber-100 text-amber-700', perms: ['Lihat Laporan', 'Tarik Dana'] },
  full:    { label: 'Admin Penuh',    icon: Shield,        color: 'bg-violet-100 text-violet-700', perms: ['Semua Akses'] },
};

const subAccounts = [
  { id: 1, name: 'Budi Santoso', email: 'budi@shopku.com', role: 'chat', active: true, lastLogin: '2 jam lalu' },
  { id: 2, name: 'Siti Rahayu', email: 'siti@shopku.com', role: 'gudang', active: true, lastLogin: '1 hari lalu' },
  { id: 3, name: 'Ahmad Fauzi', email: 'ahmad@shopku.com', role: 'finance', active: false, lastLogin: '3 hari lalu' },
];

export default function SubAccountsPage() {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [selectedRole, setSelectedRole] = useState('chat');

  useEffect(() => {
    const user = localStorage.getItem('user_data');
    if (!user) { router.push('/login'); return; }
    try { if (JSON.parse(user).role !== 'admin') router.push('/'); } catch { router.push('/'); }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="p-1.5 hover:bg-blue-700 rounded-sm transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold">Manajemen Sub-Akun</h1>
              <p className="text-blue-200 text-xs">Kelola akses karyawan toko</p>
            </div>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-1.5 bg-white text-blue-600 text-xs font-bold px-3 py-2 rounded-sm hover:bg-blue-50 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Tambah Sub-Akun
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-sm p-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-800 text-sm">Keamanan Data Terjamin</p>
            <p className="text-blue-600 text-xs mt-0.5">Setiap sub-akun hanya bisa mengakses fitur sesuai perannya. Data sensitif seperti laporan keuangan hanya bisa dilihat oleh Admin Keuangan.</p>
          </div>
        </div>

        {/* Role types */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(roleConfig).map(([key, { label, icon: Icon, color, perms }]) => (
            <div key={key} className="bg-white rounded-sm p-4 border border-gray-100">
              <div className={`w-10 h-10 ${color} rounded-sm flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-bold text-gray-800 text-sm">{label}</p>
              <ul className="mt-2 space-y-1">
                {perms.map(p => (
                  <li key={p} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Add form */}
        {showForm && (
          <div className="bg-white rounded-sm p-5 border-2 border-blue-300">
            <h2 className="font-bold text-gray-800 mb-4">Tambah Sub-Akun Baru</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                <input type="text" placeholder="Nama karyawan"
                  className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input type="email" placeholder="email@toko.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <input type="password" placeholder="Min. 8 karakter"
                  className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Peran / Role</label>
                <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400 appearance-none bg-white">
                  {Object.entries(roleConfig).map(([key, { label }]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button className="bg-blue-600 text-white font-bold text-sm px-5 py-2.5 rounded-sm hover:bg-blue-700 transition-colors">
                Simpan Sub-Akun
              </button>
              <button onClick={() => setShowForm(false)}
                className="border border-gray-200 text-gray-600 font-semibold text-sm px-5 py-2.5 rounded-sm hover:bg-gray-50 transition-colors">
                Batal
              </button>
            </div>
          </div>
        )}

        {/* Sub accounts list */}
        <div className="bg-white rounded-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-800">Sub-Akun Aktif ({subAccounts.length})</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {subAccounts.map((acc) => {
              const role = roleConfig[acc.role as keyof typeof roleConfig];
              const RoleIcon = role.icon;
              return (
                <div key={acc.id} className="flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-800 text-sm">{acc.name}</p>
                      {acc.active ? (
                        <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-gray-400" />
                      )}
                    </div>
                    <p className="text-gray-400 text-xs">{acc.email} • Login terakhir: {acc.lastLogin}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-sm ${role.color}`}>
                    <RoleIcon className="w-3 h-3" /> {role.label}
                  </span>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 hover:bg-blue-50 rounded-sm text-gray-400 hover:text-blue-600 transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 hover:bg-red-50 rounded-sm text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
