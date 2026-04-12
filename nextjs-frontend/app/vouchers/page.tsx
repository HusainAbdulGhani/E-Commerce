'use client';

import Link from 'next/link';
import { ArrowLeft, Tag, Copy, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const vouchers = [
  { code: 'SHOPKU50', title: 'Diskon 50%', desc: 'Min. belanja Rp 100.000', expiry: '30 Apr 2026', type: 'discount', color: 'from-blue-500 to-indigo-600' },
  { code: 'GRATIS10', title: 'Gratis Ongkir', desc: 'Untuk semua produk', expiry: '15 Apr 2026', type: 'shipping', color: 'from-green-500 to-teal-600' },
  { code: 'NEWUSER', title: 'Diskon Rp 25.000', desc: 'Khusus pengguna baru', expiry: '31 Des 2026', type: 'discount', color: 'from-purple-500 to-violet-600' },
  { code: 'VIP2026', title: 'Cashback 10%', desc: 'Khusus member VIP', expiry: '30 Jun 2026', type: 'cashback', color: 'from-amber-500 to-yellow-500' },
  { code: 'FLASH90', title: 'Flash Sale 90%', desc: 'Produk terpilih saja', expiry: '10 Apr 2026', type: 'discount', color: 'from-red-500 to-rose-600' },
];

export default function VouchersPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/" className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Voucher Saya</h1>
      </div>

      <div className="space-y-3">
        {vouchers.map((v) => (
          <div key={v.code} className="bg-white rounded-sm overflow-hidden flex">
            <div className={`bg-gradient-to-b ${v.color} w-3 flex-shrink-0`} />
            <div className="flex-1 p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${v.color} rounded-sm flex items-center justify-center`}>
                  <Tag className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">{v.title}</p>
                  <p className="text-gray-500 text-xs">{v.desc}</p>
                  <p className="text-gray-400 text-xs mt-0.5">Berlaku s/d {v.expiry}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="font-mono text-sm font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-sm">{v.code}</span>
                <button
                  onClick={() => handleCopy(v.code)}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors"
                >
                  {copied === v.code ? (
                    <><CheckCircle className="w-3.5 h-3.5 text-green-500" /> Tersalin!</>
                  ) : (
                    <><Copy className="w-3.5 h-3.5" /> Salin</>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
