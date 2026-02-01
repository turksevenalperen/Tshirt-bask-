/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import { CreditCard, Lock, Calendar, Shield } from 'lucide-react'

interface PaymentFormProps {
  amount: number
  onPaymentComplete: (paymentData: any) => void
}

export default function PaymentForm({ amount, onPaymentComplete }: PaymentFormProps) {
  const [loading, setLoading] = useState(false)
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
  })

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const chunks = cleaned.match(/.{1,4}/g)
    return chunks ? chunks.join(' ') : cleaned
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4)
    }
    return cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '')
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardData({ ...cardData, cardNumber: formatCardNumber(value) })
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 4) {
      setCardData({ ...cardData, expiryDate: formatExpiryDate(value) })
    }
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.length <= 3 && /^\d*$/.test(value)) {
      setCardData({ ...cardData, cvv: value })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Validasyon
    const cardNumberClean = cardData.cardNumber.replace(/\s/g, '')
    if (cardNumberClean.length !== 16) {
      alert('Kart numarası 16 haneli olmalıdır')
      setLoading(false)
      return
    }

    if (cardData.cvv.length !== 3) {
      alert('CVV 3 haneli olmalıdır')
      setLoading(false)
      return
    }

    // Simüle edilmiş ödeme işlemi (2 saniye bekle)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Demo ödeme başarılı
    onPaymentComplete({
      success: true,
      transactionId: 'TXN-' + Date.now(),
      cardLastFour: cardNumberClean.slice(-4),
      amount: amount,
    })

    setLoading(false)
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Ödeme Bilgileri</h2>
        <div className="flex items-center gap-2 text-green-600">
          <Shield className="w-5 h-5" />
          <span className="text-sm font-medium">Güvenli Ödeme</span>
        </div>
      </div>

      {/* Toplam Tutar */}
      <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Ödenecek Tutar</p>
            <p className="text-4xl font-bold text-gray-900">₺{amount.toFixed(2)}</p>
          </div>
          <CreditCard className="w-12 h-12 text-blue-600" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Kart Numarası */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kart Numarası *
          </label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              required
              value={cardData.cardNumber}
              onChange={handleCardNumberChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-lg"
              placeholder="1234 5678 9012 3456"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Demo: 1234 5678 9012 3456</p>
        </div>

        {/* Kart Sahibi */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kart Üzerindeki İsim *
          </label>
          <input
            type="text"
            required
            value={cardData.cardHolder}
            onChange={(e) => setCardData({ ...cardData, cardHolder: e.target.value.toUpperCase() })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
            placeholder="AD SOYAD"
          />
        </div>

        {/* Son Kullanma ve CVV */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Son Kullanma Tarihi *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                required
                value={cardData.expiryDate}
                onChange={handleExpiryChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                placeholder="MM/YY"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Demo: 12/25</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CVV *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                required
                value={cardData.cvv}
                onChange={handleCvvChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                placeholder="123"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Demo: 123</p>
          </div>
        </div>

        {/* Güvenlik Mesajı */}
        <div className="bg-blue-50 rounded-lg p-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-1">Güvenli Ödeme</p>
            <p className="text-gray-600">
              Tüm ödeme bilgileriniz SSL sertifikası ile şifrelenir. 
              Kart bilgileriniz saklanmaz.
            </p>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-linear-to-r from-green-600 to-emerald-600 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Ödeme İşleniyor...
            </>
          ) : (
            <>
              <Lock className="w-5 h-5" />
              ₺{amount.toFixed(2)} Öde ve Siparişi Tamamla
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-500">
          Bu bir demo ödeme sayfasıdır. Gerçek para transferi yapılmaz.
        </p>
      </form>

      {/* Kabul Edilen Kartlar */}
      <div className="mt-6 pt-6 border-t">
        <p className="text-sm text-gray-600 text-center mb-3">Kabul Edilen Kartlar</p>
        <div className="flex justify-center items-center gap-4 grayscale opacity-60">
          <div className="text-2xl">💳</div>
          <div className="text-2xl">💳</div>
          <div className="text-2xl">💳</div>
          <div className="text-2xl">💳</div>
        </div>
      </div>
    </div>
  )
}