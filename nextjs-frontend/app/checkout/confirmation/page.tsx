'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { CheckCircle, ShoppingBag, Home, ArrowRight } from 'lucide-react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id');

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50 p-10 max-w-md w-full">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 mb-6">Thank you for your purchase. We&apos;ll process your order right away.</p>

        {orderId && (
          <div className="bg-gray-50 rounded-2xl px-6 py-4 mb-6">
            <p className="text-xs text-gray-400 mb-1">Order ID</p>
            <p className="font-mono font-bold text-gray-800 text-sm break-all">{orderId}</p>
          </div>
        )}

        <div className="space-y-3">
          <Link href="/products" className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold py-3.5 rounded-2xl hover:opacity-90 transition-opacity shadow-lg shadow-violet-200">
            <ShoppingBag className="w-4 h-4" /> Continue Shopping
          </Link>
          <Link href="/" className="flex items-center justify-center gap-2 w-full bg-gray-100 text-gray-700 font-semibold py-3.5 rounded-2xl hover:bg-gray-200 transition-colors">
            <Home className="w-4 h-4" /> Back to Home <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="text-center py-16 text-gray-400">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
