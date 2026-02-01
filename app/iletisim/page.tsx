"use client";

import React from "react";

export default function IletisimPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-12 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-extrabold mb-4 tracking-tight text-primary-700 dark:text-primary-300 font-display">İletişim</h1>
        <p className="text-lg text-gray-700 dark:text-gray-200 mb-6">
          Bize ulaşmak için aşağıdaki iletişim kanallarını kullanabilirsiniz. Siparişleriniz, işbirliği teklifleri veya önerileriniz için her zaman yanınızdayız.
        </p>
        <div className="flex flex-col gap-2 text-left text-gray-600 dark:text-gray-300">
          <div><span className="font-semibold">E-posta:</span> info@tshirtbaski.com</div>
          <div><span className="font-semibold">Telefon:</span> +90 555 123 45 67</div>
          <div><span className="font-semibold">Adres:</span> İstanbul, Türkiye</div>
        </div>
      </div>
    </main>
  );
}
