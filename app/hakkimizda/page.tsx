"use client";

import React from "react";

export default function HakkimizdaPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-12 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-extrabold mb-4 tracking-tight text-primary-700 dark:text-primary-300 font-display">Hakkımızda</h1>
        <p className="text-lg text-gray-700 dark:text-gray-200 mb-6">
          T-shirt Baski olarak, kişiye özel tasarımlar ve kaliteli baskı hizmetiyle müşterilerimize en iyi deneyimi sunmayı amaçlıyoruz. Modern teknolojilerle donatılmış atölyemizde, hayalinizdeki tasarımları gerçeğe dönüştürüyoruz. Müşteri memnuniyeti ve sürdürülebilir üretim ilkelerimizle, her siparişi özenle hazırlıyoruz.
        </p>
        <div className="flex flex-col gap-2 text-left text-gray-600 dark:text-gray-300">
          <div><span className="font-semibold">Kuruluş:</span> 2024</div>
          <div><span className="font-semibold">Lokasyon:</span> İstanbul, Türkiye</div>
          <div><span className="font-semibold">Vizyonumuz:</span> Yaratıcı, özgün ve kaliteli ürünlerle sektörde öncü olmak.</div>
        </div>
      </div>
    </main>
  );
}
