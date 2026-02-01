'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

const slides = [
  {
    id: 1,
    title: 'Kendi Tasarımını Oluştur',
    description: 'Özel tişört baskı ile hayal ettiğin tasarımı gerçeğe dönüştür',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    color: 'from-blue-600 to-purple-600'
  },
  {
    id: 2,
    title: 'Yüksek Kalite Baskı',
    description: 'Profesyonel ekipman ile uzun ömürlü baskı garantisi',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
    color: 'from-pink-600 to-red-600'
  },
  {
    id: 3,
    title: 'Hızlı Teslimat',
    description: 'Siparişini ver, kapına gelsin. Kolay ve hızlı!',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    color: 'from-green-600 to-teal-600'
  },
  {
    id: 4,
    title: 'Her Beden Mevcut',
    description: 'S\'den XXL\'e kadar tüm bedenler stokta',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    color: 'from-orange-600 to-yellow-600'
  },
  {
    id: 5,
    title: 'Uygun Fiyat',
    description: 'Kaliteli ürünler, makul fiyatlar',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80',
    color: 'from-indigo-600 to-blue-600'
  }
]

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    emblaApi.on('select', onSelect)
    onSelect()

    // Auto-play
    const interval = setInterval(() => {
      emblaApi.scrollNext()
    }, 5000)

    return () => {
      clearInterval(interval)
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  return (
    <div className="relative w-full overflow-hidden bg-gray-900">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide) => (
            <div key={slide.id} className="flex-[0_0_100%] min-w-0">
              <div className={`relative h-125 lg:h-150 bg-linear-to-br ${slide.color}`}>
                <div className="absolute inset-0 bg-black/30" />
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover mix-blend-overlay opacity-50"
                  priority={slide.id === 1}
                />
                <div className="relative h-full flex items-center justify-center text-center px-4">
                  <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200">
                      {slide.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-2 h-2 rounded-full transition ${
              index === selectedIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}