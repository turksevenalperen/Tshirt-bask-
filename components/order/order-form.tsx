/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import AddressSelector from './address-selector'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import ImageUpload from './image-upload'
import SizeSelector from './size-selector'
import PaymentForm from './payment-form'
import { Mail, User, Phone, MapPin, Building } from 'lucide-react'

interface OrderFormProps {
  isGuest?: boolean
  userEmail?: string
  userId?: string
  productId?: string
  productPrice?: number
}

export default function OrderForm({ 
  isGuest = true, 
  userEmail, 
  userId,
  productId = 'tshirt',
  productPrice = 299.99
}: OrderFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [imageUrl, setImageUrl] = useState('')
  const [size, setSize] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: userEmail || '',
    phone: '',
    address: '',
    city: '',
    district: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleNextStep = () => {
    if (step === 1) {
      if (!imageUrl) {
        toast.error('Lütfen tasarım resmini yükleyin!')
        return
      }
      if (!size) {
        toast.error('Lütfen beden seçin!')
        return
      }
      setStep(2)
    } else if (step === 2) {
      if (isGuest) {
        if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.district) {
          toast.error('Lütfen tüm alanları doldurun!')
          return
        }
      }
      setStep(3)
    }
  }

  const handlePaymentComplete = async (paymentData: any) => {
    setLoading(true)

    try {
      const orderData = {
        imageUrl,
        size,
        quantity: 1,
        price: productPrice,
        productId,
        paymentData,
        ...(isGuest ? {
          guestName: formData.name,
          guestEmail: formData.email,
          guestPhone: formData.phone,
          guestAddress: formData.address,
          guestCity: formData.city,
          guestDistrict: formData.district,
        } : {
          userId,
        })
      }

      console.log('📦 Gönderilen sipariş:', orderData)

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Sipariş oluşturulamadı')
      }

      toast.success('Sipariş başarıyla oluşturuldu! 🎉')
      router.push(`/siparis-takip?orderNumber=${data.orderNumber}`)
    } catch (error: any) {
      toast.error(error.message || 'Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 -z-10">
            <div 
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            />
          </div>

          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
            }`}>
              {step > 1 ? '✓' : '1'}
            </div>
            <span className="text-sm mt-2 font-medium">Tasarım</span>
          </div>

          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
              step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
            }`}>
              {step > 2 ? '✓' : '2'}
            </div>
            <span className="text-sm mt-2 font-medium">Bilgiler</span>
          </div>

          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
              step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
            }`}>
              3
            </div>
            <span className="text-sm mt-2 font-medium">Ödeme</span>
          </div>
        </div>
      </div>

      {/* Step 1: Tasarım */}
      {step === 1 && (
        <>
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              1. Tasarımınızı Yükleyin
            </h2>
            <ImageUpload onUploadComplete={setImageUrl} />
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              2. Beden Seçin
            </h2>
            <SizeSelector selected={size} onSelect={setSize} />
          </div>

          <button
            onClick={handleNextStep}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition"
          >
            Devam Et →
          </button>
        </>
      )}

      {/* Step 2: Bilgiler */}
      {step === 2 && isGuest && (
        <>
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              İletişim ve Teslimat Bilgileri
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Adınız Soyadınız"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">E-posta *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="ornek@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Telefon *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="0555 555 55 55"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">İl *</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="İstanbul"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">İlçe *</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="district"
                    required
                    value={formData.district}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Kadıköy"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Açık Adres *</label>
                <textarea
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Mahalle, sokak, bina no, daire no..."
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              ← Geri
            </button>
            <button
              onClick={handleNextStep}
              className="flex-1 bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Ödemeye Geç →
            </button>
          </div>
        </>
      )}

      {step === 2 && !isGuest && (
  <>
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Teslimat Adresi
      </h2>
      
      <AddressSelector onAddressSelect={(address) => {
        if (address) {
          setFormData({
            name: address.name,
            email: userEmail || '',
            phone: address.phone,
            address: address.address,
            city: address.city,
            district: address.district,
          })
        }
      }} />
    </div>

    <div className="flex gap-4">
      <button
        onClick={() => setStep(1)}
        className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-300 transition"
      >
        ← Geri
      </button>
      <button
        onClick={handleNextStep}
        className="flex-1 bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Ödemeye Geç →
      </button>
    </div>
  </>
)}

      {/* Step 3: Ödeme */}
      {step === 3 && (
        <>
          <PaymentForm 
            amount={productPrice} 
            onPaymentComplete={handlePaymentComplete}
          />

          <button
            onClick={() => setStep(2)}
            className="w-full bg-gray-200 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            ← Geri Dön
          </button>
        </>
      )}
    </div>
  )
}