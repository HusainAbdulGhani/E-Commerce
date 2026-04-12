'use client';

import './globals.css';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ToastContainer } from '@/components/Toast';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <title>ShopKu — Belanja Online Terlengkap & Terpercaya</title>
        <meta name="description" content="Belanja online terlengkap, termudah & terpercaya. Temukan produk elektronik, fashion, rumah tangga, dan lainnya." />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
      </head>
      <body className="bg-gray-100 min-h-screen flex flex-col">
        <QueryClientProvider client={queryClient}>
          <Navbar />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
          <ToastContainer />
        </QueryClientProvider>
      </body>
    </html>
  );
}
