/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
 
'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Package, Truck, CheckCircle, XCircle, Clock, ArrowLeft, Mail, Phone, MapPin, User } from 'lucide-react'

const statusConfig = {
  PENDING: {
    icon: Clock,
    color: 'text-blue-600 bg-blue-100',
    title: 'Sipariş Alındı',
    description: 'Siparişiniz alındı ve hazırlanıyor'
  },
  SHIPPED: {
    icon: Truck,
    color: 'text-orange-600 bg-orange-100',
    title: 'Kargoya Verildi',
    description: 'Siparişiniz kargoya teslim edildi'
  },
  DELIVERED: {
    icon: CheckCircle,
    color: 'text-green-600 bg-green-100',
    title: 'Teslim Edildi',
    description: 'Siparişiniz teslim edildi'
  },
  CANCELLED: {
    icon: XCircle,
    color: 'text-red-600 bg-red-100',
    title: 'İptal Edildi',
    description: 'Siparişiniz iptal edildi'
  }
}

function OrderTrackingContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('orderNumber')
  
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (orderNumber) {
      fetchOrder()
    }
  }, [orderNumber])

  const fetchOrder = async () => {
    try {
      const response = await fetch(`/api/orders?orderNumber=${orderNumber}`)
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Sipariş bulunamadı')
      }
      
      setOrder(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Sipariş bilgileri yükleniyor...</p>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sipariş Bulunamadı</h2>
          <p className="text-gray-600 mb-6">{error || 'Geçersiz sipariş numarası'}</p>
          <Link href="/" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    )
  }

  const StatusIcon = statusConfig[order.status as keyof typeof statusConfig].icon

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            Ana Sayfaya Dön
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Sipariş Durumu */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${statusConfig[order.status as keyof typeof statusConfig].color} mb-4`}>
              <StatusIcon className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {statusConfig[order.status as keyof typeof statusConfig].title}
            </h1>
            <p className="text-gray-600">
              {statusConfig[order.status as keyof typeof statusConfig].description}
            </p>
          </div>

          {/* Sipariş Numarası */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Sipariş Numarası</p>
                <p className="text-xl font-mono font-bold text-gray-900">{order.orderNumber}</p>
              </div>
              <Package className="w-8 h-8 text-gray-400" />
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-4">
            {['PENDING', 'SHIPPED', 'DELIVERED'].map((status, index) => {
              const isActive = ['PENDING', 'SHIPPED', 'DELIVERED'].indexOf(order.status) >= index
              const isCancelled = order.status === 'CANCELLED'
              
              return (
                <div key={status} className="flex items-center gap-4">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${isActive && !isCancelled ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}
                    ${isCancelled ? 'bg-red-100 text-red-600' : ''}
                  `}>
                    {isActive && !isCancelled ? '✓' : index + 1}
                  </div>
                  <div className="flex-1">
                    <p className={`font-semibold ${isActive && !isCancelled ? 'text-gray-900' : 'text-gray-400'}`}>
                      {statusConfig[status as keyof typeof statusConfig].title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {statusConfig[status as keyof typeof statusConfig].description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Sipariş Detayları */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Ürün Bilgisi */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Ürün Bilgisi</h2>
            <div className="aspect-square relative rounded-lg overflow-hidden mb-4 bg-gray-100">
              <Image
                src={order.imageUrl}
                alt="Tasarım"
                fill
                className="object-contain"
              />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Beden:</span>
                <span className="font-semibold">{order.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Adet:</span>
                <span className="font-semibold">{order.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tutar:</span>
                <span className="font-semibold text-blue-600">₺{order.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Teslimat Bilgisi */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Teslimat Bilgisi</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Alıcı</p>
                  <p className="font-semibold">{order.guestName || order.user?.name}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">E-posta</p>
                  <p className="font-semibold">{order.guestEmail || order.user?.email}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Telefon</p>
                  <p className="font-semibold">{order.guestPhone || order.user?.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Adres</p>
                  <p className="font-semibold">
                    {order.guestAddress || order.user?.address}<br />
                    {order.guestDistrict || order.user?.district} / {order.guestCity || order.user?.city}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tarih Bilgisi */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 mb-1">Sipariş Tarihi</p>
              <p className="font-semibold">{new Date(order.createdAt).toLocaleString('tr-TR')}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">Son Güncelleme</p>
              <p className="font-semibold">{new Date(order.updatedAt).toLocaleString('tr-TR')}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    }>
      <OrderTrackingContent />
    </Suspense>
  )
}