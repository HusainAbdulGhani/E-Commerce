'use client';

import Link from 'next/link';
import { ArrowLeft, Lock, Smartphone, Mail, Fingerprint, Shield, CheckCircle, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

type SecurityItem = {
  icon: React.ElementType;
  label: string;
  desc: string;
  status: 'ok' | 'active' | 'warning';
  action: string | null;
  toggle?: boolean;
  value?: boolean;
  setter?: (v: boolean) => void;
};

export default function SecurityPage() {
  const [twoFA, setTwoFA] = useState(false);
  const [biometric, setBiometric] = useState(true);

  const items: SecurityItem[] = [
    { icon: Lock,        label: 'Password',              desc: 'Terakhir diubah 30 hari lalu', status: 'ok',      action: 'Ubah' },
    { icon: Smartphone,  label: 'Nomor HP',              desc: '+62 812-xxxx-xxxx',            status: 'ok',      action: 'Ubah' },
    { icon: Mail,        label: 'Email',                 desc: 'user@email.com',               status: 'ok',      action: 'Ubah' },
    { icon: Fingerprint, label: 'Biometrik',             desc: 'Sidik jari & Face ID',         status: 'active',  action: null, toggle: true, value: biometric, setter: setBiometric },
    { icon: Shield,      label: 'Verifikasi 2 Langkah', desc: 'OTP via SMS/Email',             status: 'warning', action: 'Aktifkan', toggle: true, value: twoFA, setter: setTwoFA },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/account" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Keamanan Akun</h1>
      </div>

      <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-sm p-5 text-white">
        <div className="flex items-center gap-3 mb-3">
          <Shield className="w-8 h-8" />
          <div>
            <p className="font-bold text-lg">Keamanan Akun: Baik</p>
            <p className="text-green-200 text-sm">3 dari 4 fitur keamanan aktif</p>
          </div>
        </div>
        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full" style={{ width: '75%' }} />
        </div>
      </div>

      <div className="bg-white rounded-sm divide-y divide-gray-50">
        {items.map(({ icon: Icon, label, desc, status, action, toggle, value, setter }) => (
          <div key={label} className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-sm flex items-center justify-center ${
                status === 'ok' || status === 'active' ? 'bg-green-50' : 'bg-amber-50'
              }`}>
                <Icon className={`w-5 h-5 ${status === 'ok' || status === 'active' ? 'text-green-600' : 'text-amber-600'}`} />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">{label}</p>
                <p className="text-gray-400 text-xs">{desc}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {status === 'ok' && <CheckCircle className="w-4 h-4 text-green-500" />}
              {status === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
              {toggle && setter ? (
                <button onClick={() => setter(!value)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${value ? 'bg-blue-600' : 'bg-gray-300'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${value ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              ) : action ? (
                <button className="text-blue-600 text-xs font-semibold hover:underline">{action}</button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
