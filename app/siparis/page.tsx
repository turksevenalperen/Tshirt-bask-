/* eslint-disable react/jsx-no-undef */
'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import OrderForm from '@/components/order/order-form'

const products = [
  {
    id: 'tshirt',
    name: 'T-Shirt',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    gradient: 'from-blue-500 to-purple-600',
    features: ['%100 Pamuk', 'Nefes Alır', 'Dayanıklı Baskı']
  },
  {
    id: 'sweatshirt',
    name: 'Sweatshirt',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
    gradient: 'from-orange-500 to-red-600',
    features: ['Sıcak Tutan', 'Kaliteli Kumaş', 'Konforlu']
  },
  {
    id: 'canta', // <-- id ve slug aynı olmalı
    name: 'Bez Çanta',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
    gradient: 'from-green-500 to-teal-600',
    features: ['Çevreci', 'Dayanıklı', 'Geniş Hacim']
  }
]

function OrderPageContent() {
  const searchParams = useSearchParams()
  const productParam = searchParams.get('product')
  
  const [userId, setUserId] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<string>(productParam || '')

  useEffect(() => {
    checkAuth()
  }, [])

  useEffect(() => {
    if (productParam) {
      setSelectedProduct(productParam)
    }
  }, [productParam])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUserId(data.user.id)
        setUserEmail(data.user.email)
      }
    } catch (error) {
      console.log('Kullanıcı giriş yapmamış')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const selectedProductData = products.find(p => p.id === selectedProduct)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Ana Sayfaya Dön
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-50" />
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Özel Tasarım Siparişi
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hayalindeki tasarımı seç, yükle ve sipariş ver. Biz senin için basalım! 🎨
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 pb-20">
        {/* Ürün Seçimi */}
        {!selectedProduct && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              1. Ürün Seçin
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {products.map((product) => (
                <button
                  key={product.id}
                  onClick={() => setSelectedProduct(product.id)}
                  className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-left bg-white"
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Title on image */}
                    <div className="absolute bottom-4 left-6">
                      <h3 className="text-3xl font-bold text-white">
                        {product.name}
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-3xl font-bold bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`}>
                        ₺{product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Features */}
                    <div className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-gray-600">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${product.gradient}`} />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <div className="text-blue-600 font-semibold group-hover:gap-2 transition-all flex items-center justify-center gap-1">
                        Seç ve Devam Et
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Seçili Ürün + Form */}
        {selectedProduct && selectedProductData && (
          <div className="space-y-8">
            {/* Seçili Ürün Özeti */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Seçtiğiniz Ürün</h2>
                <button
                  onClick={() => setSelectedProduct('')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Değiştir
                </button>
              </div>

              <div className="flex items-center gap-6">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image
                    src={selectedProductData.image}
                    alt={selectedProductData.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-gray-900">{selectedProductData.name}</h3>
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">₺{selectedProductData.price.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Sipariş Formu */}
            <OrderForm 
              isGuest={!userId} 
              userEmail={userEmail || undefined}
              userId={userId || undefined}
              productId={selectedProduct}
              productPrice={selectedProductData.price}
            />
          </div>
        )}

        {/* Ürün seçilmemişse placeholder */}
        {!selectedProduct && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mb-4">
              <span className="text-4xl">👕</span>
            </div>
            <p className="text-xl text-gray-500">
              Devam etmek için bir ürün seçin
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default function OrderPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    }>
      <OrderPageContent />
    </Suspense>
  )
}