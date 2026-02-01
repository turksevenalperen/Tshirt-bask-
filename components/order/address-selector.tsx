/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
'use client'

import { useState, useEffect } from 'react'
import { MapPin, Plus, Check } from 'lucide-react'
import { toast } from 'sonner'

interface Address {
  id: string
  title: string
  name: string
  phone: string
  address: string
  city: string
  district: string
  isDefault: boolean
}

interface AddressSelectorProps {
  onAddressSelect: (address: Address | null) => void
}

export default function AddressSelector({ onAddressSelect }: AddressSelectorProps) {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    name: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    isDefault: false
  })

  useEffect(() => {
    fetchAddresses()
  }, [])

  const fetchAddresses = async () => {
    try {
      const response = await fetch('/api/addresses')
      if (response.ok) {
        const data = await response.json()
        setAddresses(data)
        
        // Varsayılan adresi seç
        const defaultAddress = data.find((a: Address) => a.isDefault)
        if (defaultAddress) {
          setSelectedId(defaultAddress.id)
          onAddressSelect(defaultAddress)
        }
      }
    } catch (error) {
      console.error('Addresses fetch error:', error)
    }
  }

  const handleSelect = (address: Address) => {
    setSelectedId(address.id)
    onAddressSelect(address)
  }

  const handleSubmitNew = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) throw new Error('Adres eklenemedi')

      const newAddress = await response.json()
      toast.success('Adres eklendi!')
      
      setAddresses([...addresses, newAddress])
      setSelectedId(newAddress.id)
      onAddressSelect(newAddress)
      
      setShowNewForm(false)
      setFormData({
        title: '',
        name: '',
        phone: '',
        address: '',
        city: '',
        district: '',
        isDefault: false
      })
    } catch (error) {
      toast.error('Adres eklenemedi')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Teslimat Adresi Seçin</h3>
        <button
          type="button"
          onClick={() => setShowNewForm(!showNewForm)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <Plus className="w-5 h-5" />
          Yeni Adres
        </button>
      </div>

      {/* Yeni Adres Formu */}
      {showNewForm && (
        <div className="bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
          <h4 className="font-semibold text-gray-900 mb-3">Yeni Adres Ekle</h4>
          <form onSubmit={handleSubmitNew} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Adres Başlığı (Ev, İş)"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="px-3 py-2 border rounded-lg text-sm"
                required
              />
              <input
                type="text"
                placeholder="Ad Soyad"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-3 py-2 border rounded-lg text-sm"
                required
              />
              <input
                type="tel"
                placeholder="Telefon"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="px-3 py-2 border rounded-lg text-sm"
                required
              />
              <input
                type="text"
                placeholder="İl"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="px-3 py-2 border rounded-lg text-sm"
                required
              />
              <input
                type="text"
                placeholder="İlçe"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="px-3 py-2 border rounded-lg text-sm"
                required
              />
            </div>
            <textarea
              placeholder="Açık Adres"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border rounded-lg text-sm"
              required
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:bg-gray-300"
              >
                {loading ? 'Ekleniyor...' : 'Kaydet'}
              </button>
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-300"
              >
                İptal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Adres Listesi */}
      <div className="space-y-3">
        {addresses.map((address) => (
          <button
            key={address.id}
            type="button"
            onClick={() => handleSelect(address)}
            className={`w-full text-left p-4 rounded-lg border-2 transition ${
              selectedId === address.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <MapPin className={`w-5 h-5 mt-0.5 ${selectedId === address.id ? 'text-blue-600' : 'text-gray-400'}`} />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900">{address.title}</span>
                    {address.isDefault && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                        Varsayılan
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{address.name}</p>
                  <p className="text-sm text-gray-600">{address.phone}</p>
                  <p className="text-sm text-gray-500 mt-1">{address.address}</p>
                  <p className="text-sm text-gray-500">{address.district} / {address.city}</p>
                </div>
              </div>
              {selectedId === address.id && (
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {addresses.length === 0 && !showNewForm && (
        <div className="text-center py-8 text-gray-500">
          <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-300" />
          <p>Henüz kayıtlı adresiniz yok</p>
          <button
            type="button"
            onClick={() => setShowNewForm(true)}
            className="mt-3 text-blue-600 hover:text-blue-700 font-medium"
          >
            İlk adresinizi ekleyin
          </button>
        </div>
      )}
    </div>
  )
}