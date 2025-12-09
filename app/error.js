'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { FaExclamationCircle, FaHome, FaRedo } from 'react-icons/fa';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-soft">
      <div className="text-center px-4 max-w-2xl">
        <div className="mb-8">
          <FaExclamationCircle className="text-8xl text-red-500 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            حدث خطأ ما
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            عذراً، حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.
          </p>
          {error?.message && (
            <p className="text-sm text-gray-500 mb-4 bg-red-50 p-4 rounded-lg">
              {error.message}
            </p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all inline-flex items-center justify-center gap-2"
          >
            <FaRedo />
            إعادة المحاولة
          </button>
          <Link
            href="/"
            className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-flex items-center justify-center gap-2"
          >
            <FaHome />
            العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

