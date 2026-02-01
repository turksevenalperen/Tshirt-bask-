'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const products = [
  {
    id: 1,
    title: 'Sweatshirt',
    subtitle: 'Sıcacık ve Konforlu',
    description: 'Kaliteli kumaş ile üretilmiş sweatshirtler. Özel tasarımını oluştur, her mevsim rahatça giy.',
    image: 'https://static.ticimax.cloud/3841/uploads/urunresimleri/buyuk/iki-kadin-nakis-baskili-t-shirt---beyaz-9318.jpg',
    gradient: 'from-orange-500 to-red-600',
    href: '/siparis?product=sweatshirt'
  },
  {
    id: 2,
    title: 'T-Shirt',
    subtitle: 'Klasik ve Şık',
    description: '%100 pamuk, nefes alan kumaş. Kendi tarzını yansıt, özel tasarımını hayata geçir.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    gradient: 'from-blue-500 to-purple-600',
    href: '/siparis?product=tshirt'
  },
  {
    id: 3,
    title: 'Bez Çanta',
    subtitle: 'Çevreci ve Stil Sahibi',
    description: 'Dayanıklı kanvas kumaş. Günlük kullanım için ideal, tamamen sana özel baskı seçeneğiyle.',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
    gradient: 'from-green-500 to-teal-600',
    href: '/siparis?product=canta'
  }
]

export default function ProductCards() {
  return (
    <section className="py-20 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ürünlerimizi Keşfet
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kaliteli kumaş, özel baskı. Sen tasarla, biz yapalım.
          </p>
        </div>

        {/* Grid Yapısı: 2 Üstte, 1 Altta Ortada */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {products.map((product, index) => (
            <Link
              key={product.id}
              href={product.href}
              className={`
                group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 bg-white
                ${index === 2 ? 'md:col-span-2 md:max-w-xl md:justify-self-center w-full' : ''}
              `}
            >
              {/* Image Container - %100 Doluluk için object-cover */}
<div className="relative h-150 md:h-200 overflow-hidden">                <div className={`absolute inset-0 bg-linear-to-br ${product.gradient} opacity-20 group-hover:opacity-30 transition-opacity z-10`} />
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  // object-cover sayesinde resim alanı %100 doldurur, boşluk kalmaz.
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-w-768px) 100vw, 50vw"
                />
                
                {/* Karartma katmanı - metinlerin okunması için */}
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent z-20" />
                
                {/* Resim Üzerindeki Metinler */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-30">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {product.title}
                  </h3>
                  <p className="text-white/90 text-lg font-medium">
                    {product.subtitle}
                  </p>
                </div>
              </div>

              {/* Alt İçerik Bölümü */}
              <div className="p-8">
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className={`text-transparent bg-linear-to-r ${product.gradient} bg-clip-text font-bold text-xl`}>
                    Hemen Tasarla
                  </span>
                  <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-2 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}