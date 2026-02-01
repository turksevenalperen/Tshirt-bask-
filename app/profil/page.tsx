/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { User, Mail, Phone, MapPin, Package, Settings, LogOut, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        router.push('/giris')
      }
    } catch (error) {
      router.push('/giris')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    toast.success('Çıkış yapıldı')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Profilim</h1>
          <p className="text-blue-100">Hesap bilgilerinizi ve siparişlerinizi yönetin</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
              <div className="text-center pb-6 border-b">
                <div className="w-20 h-20 bg-linear-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-gray-500 text-sm">{user?.email}</p>
              </div>

              <Link
                href="/profil"
                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-50 text-blue-600 font-medium"
              >
                <User className="w-5 h-5" />
                Hesap Bilgileri
              </Link>

              <Link
                href="/profil/adresler"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition"
              >
                <MapPin className="w-5 h-5" />
                Adreslerim
              </Link>

              <Link
                href="/profil/siparisler"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition"
              >
                <Package className="w-5 h-5" />
                Siparişlerim
              </Link>

              <Link
                href="/profil/ayarlar"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition"
              >
                <Settings className="w-5 h-5" />
                Ayarlar
              </Link>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 text-red-600 font-medium transition"
              >
                <LogOut className="w-5 h-5" />
                Çıkış Yap
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hesap Bilgileri */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Hesap Bilgileri</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Ad Soyad</p>
                    <p className="font-semibold text-gray-900">{user?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">E-posta</p>
                    <p className="font-semibold text-gray-900">{user?.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Telefon</p>
                    <p className="font-semibold text-gray-900">{user?.phone || 'Belirtilmemiş'}</p>
                  </div>
                </div>
              </div>

              <Link
                href="/profil/ayarlar"
                className="mt-6 inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                <Settings className="w-5 h-5" />
                Bilgileri Düzenle
              </Link>
            </div>

            {/* Hızlı Aksiyonlar */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/profil/adresler"
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:scale-110 transition">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <Plus className="w-5 h-5 text-gray-400" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Adreslerim</h4>
                <p className="text-gray-600 text-sm">Teslimat adreslerini yönet</p>
              </Link>

              <Link
                href="/profil/siparisler"
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 group-hover:scale-110 transition">
                    <Package className="w-6 h-6" />
                  </div>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Siparişlerim</h4>
                <p className="text-gray-600 text-sm">Sipariş geçmişini görüntüle</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}