import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-4">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="footer-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3B82F6"/>
                    <stop offset="100%" stopColor="#6366F1"/>
                  </linearGradient>
                </defs>
                <rect x="4" y="14" width="28" height="18" rx="3" fill="url(#footer-grad)"/>
                <path d="M12 14V11C12 7.686 14.686 5 18 5C21.314 5 24 7.686 24 11V14" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <rect x="4" y="14" width="28" height="6" rx="3" fill="white" fillOpacity="0.15"/>
                <path d="M20 18L16 24H19L18 30L22 23H19L20 18Z" fill="white" fillOpacity="0.9"/>
              </svg>
              <span className="font-extrabold text-xl text-blue-600">
                Shop<span className="text-yellow-400">Ku</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Belanja online terlengkap, termudah & terpercaya di Indonesia.
            </p>
          </div>

          {[
            { title: 'Layanan Pelanggan', links: ['Pusat Bantuan', 'Cara Belanja', 'Cara Pembayaran', 'Cara Pengembalian', 'Hubungi Kami'] },
            { title: 'Tentang Shopku', links: ['Tentang Kami', 'Karir', 'Blog', 'Kebijakan Privasi', 'Syarat & Ketentuan'] },
            { title: 'Pembayaran', links: ['Transfer Bank', 'Kartu Kredit', 'Dompet Digital', 'COD', 'Cicilan 0%'] },
            { title: 'Ikuti Kami', links: ['Instagram', 'Facebook', 'Twitter', 'YouTube', 'TikTok'] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h3 className="font-bold text-gray-800 mb-3 text-sm">{title}</h3>
              <ul className="space-y-2">
                {links.map(l => (
                  <li key={l}>
                    <span className="text-gray-500 text-sm hover:text-blue-500 cursor-pointer transition-colors">{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-400 text-xs">© 2026 ShopKu. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-xs">🇮🇩 Indonesia</span>
            <span className="text-gray-400 text-xs">IDR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
