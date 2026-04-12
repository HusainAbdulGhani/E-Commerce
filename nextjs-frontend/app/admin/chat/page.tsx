'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MessageSquare, Send, Megaphone, Bot, ShoppingCart } from 'lucide-react';

const chats = [
  { id: 1, name: 'Budi Santoso', msg: 'Apakah masih ada stok?', time: '2 mnt', unread: 2, avatar: '👨' },
  { id: 2, name: 'Siti Rahayu', msg: 'Kapan bisa dikirim?', time: '15 mnt', unread: 1, avatar: '👩' },
  { id: 3, name: 'Ahmad Fauzi', msg: 'Terima kasih kak!', time: '1 jam', unread: 0, avatar: '👨‍💼' },
  { id: 4, name: 'Dewi Lestari', msg: 'Bisa minta diskon?', time: '2 jam', unread: 0, avatar: '👩‍💼' },
];

const interestedBuyers = [
  { name: 'Rudi Hermawan', product: 'Wireless Headphones', time: '30 mnt lalu' },
  { name: 'Maya Putri', product: 'Smartwatch Pro', time: '1 jam lalu' },
  { name: 'Eko Prasetyo', product: 'Gaming Keyboard', time: '2 jam lalu' },
];

export default function ChatPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('inbox');
  const [autoReply, setAutoReply] = useState(true);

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
          <h1 className="text-lg font-bold">Chat & Interaksi</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Tabs */}
        <div className="bg-white rounded-sm">
          <div className="flex border-b border-gray-100">
            {[
              { id: 'inbox', label: 'Kotak Masuk', icon: MessageSquare, badge: 3 },
              { id: 'broadcast', label: 'Broadcast', icon: Megaphone, badge: 0 },
              { id: 'interested', label: 'Pembeli Tertarik', icon: ShoppingCart, badge: 3 },
              { id: 'autoreply', label: 'Auto-Reply', icon: Bot, badge: 0 },
            ].map(({ id, label, icon: Icon, badge }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}>
                <Icon className="w-4 h-4" />
                {label}
                {badge > 0 && <span className="bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{badge}</span>}
              </button>
            ))}
          </div>

          <div className="p-4">
            {activeTab === 'inbox' && (
              <div className="space-y-2">
                {chats.map((chat) => (
                  <div key={chat.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-sm cursor-pointer transition-colors">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                      {chat.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-gray-800 text-sm">{chat.name}</p>
                        <span className="text-xs text-gray-400">{chat.time}</span>
                      </div>
                      <p className="text-gray-500 text-xs truncate">{chat.msg}</p>
                    </div>
                    {chat.unread > 0 && (
                      <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'broadcast' && (
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-sm p-4">
                  <p className="font-semibold text-gray-800 mb-1">Chat Broadcast</p>
                  <p className="text-gray-500 text-sm">Kirim pesan promo ke semua pembeli yang pernah berinteraksi</p>
                </div>
                <textarea
                  placeholder="Tulis pesan broadcast kamu di sini... (contoh: Halo! Ada flash sale 50% hari ini untuk produk pilihan. Gunakan kode FLASH50 sekarang!)"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400 resize-none"
                />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-400">Target: 234 pembeli aktif</p>
                  <button className="flex items-center gap-2 bg-blue-600 text-white font-bold px-5 py-2.5 rounded-sm hover:bg-blue-700 transition-colors text-sm">
                    <Send className="w-4 h-4" /> Kirim Broadcast
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'interested' && (
              <div className="space-y-3">
                <div className="bg-amber-50 border border-amber-200 rounded-sm p-3">
                  <p className="text-amber-800 text-sm font-medium">💡 {interestedBuyers.length} pembeli sudah masukkan produkmu ke keranjang tapi belum checkout. Kirim voucher khusus untuk mendorong mereka!</p>
                </div>
                {interestedBuyers.map((buyer) => (
                  <div key={buyer.name} className="flex items-center justify-between p-3 border border-gray-100 rounded-sm hover:border-blue-200 transition-colors">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{buyer.name}</p>
                      <p className="text-gray-400 text-xs">Tertarik: {buyer.product} • {buyer.time}</p>
                    </div>
                    <button className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-sm hover:bg-blue-700 transition-colors">
                      Kirim Voucher
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'autoreply' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-sm">
                  <div>
                    <p className="font-semibold text-gray-800">Auto-Reply Aktif</p>
                    <p className="text-gray-500 text-sm">Balas pesan otomatis saat kamu offline</p>
                  </div>
                  <button
                    onClick={() => setAutoReply(!autoReply)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${autoReply ? 'bg-blue-600' : 'bg-gray-300'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${autoReply ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Pesan Auto-Reply</label>
                  <textarea
                    defaultValue="Halo! Terima kasih sudah menghubungi Shopku Official Store. Kami sedang tidak online saat ini. Kami akan membalas pesanmu segera. Untuk info produk, silakan cek halaman toko kami. 😊"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-sm text-sm focus:outline-none focus:border-blue-400 resize-none"
                  />
                </div>
                <button className="bg-blue-600 text-white font-bold px-5 py-2.5 rounded-sm hover:bg-blue-700 transition-colors text-sm">
                  Simpan Pengaturan
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
