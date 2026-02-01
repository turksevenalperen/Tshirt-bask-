/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, DollarSign, ShoppingBag, Users, Package, Calendar } from 'lucide-react'

interface Stats {
  totalOrders: number
  totalRevenue: number
  pendingOrders: number
  completedOrders: number
  totalCustomers: number
  averageOrderValue: number
  recentOrders: any[]
  topProducts: any[]
  monthlyRevenue: { month: string; revenue: number }[]
}

export default function StatisticsPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('all') // all, month, week

  useEffect(() => {
    fetchStats()
  }, [timeRange])

  const fetchStats = async () => {
    try {
      const response = await fetch(`/api/admin/stats?range=${timeRange}`)
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Stats fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !stats) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">İstatistikler</h1>
          <p className="text-gray-600">Satış performansı ve analizler</p>
        </div>

        {/* Time Range Filter */}
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Tüm Zamanlar</option>
          <option value="month">Bu Ay</option>
          <option value="week">Bu Hafta</option>
        </select>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Toplam Sipariş */}
        <div className="bg-linear-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-blue-100 text-sm mb-1">Toplam Sipariş</p>
          <p className="text-4xl font-bold">{stats.totalOrders}</p>
        </div>

        {/* Toplam Gelir */}
        <div className="bg-linear-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <DollarSign className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-green-100 text-sm mb-1">Toplam Gelir</p>
          <p className="text-4xl font-bold">₺{stats.totalRevenue.toFixed(2)}</p>
        </div>

        {/* Bekleyen Siparişler */}
        <div className="bg-linear-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
            <Calendar className="w-5 h-5" />
          </div>
          <p className="text-orange-100 text-sm mb-1">Bekleyen Siparişler</p>
          <p className="text-4xl font-bold">{stats.pendingOrders}</p>
        </div>

        {/* Tamamlanan Siparişler */}
        <div className="bg-linear-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-purple-100 text-sm mb-1">Tamamlanan</p>
          <p className="text-4xl font-bold">{stats.completedOrders}</p>
        </div>

        {/* Toplam Müşteri */}
        <div className="bg-linear-to-br from-pink-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <Users className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-pink-100 text-sm mb-1">Toplam Müşteri</p>
          <p className="text-4xl font-bold">{stats.totalCustomers}</p>
        </div>

        {/* Ortalama Sipariş Değeri */}
        <div className="bg-linear-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <DollarSign className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-indigo-100 text-sm mb-1">Ort. Sipariş Değeri</p>
          <p className="text-4xl font-bold">₺{stats.averageOrderValue.toFixed(2)}</p>
        </div>
      </div>

      {/* En Çok Satan Ürünler */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">En Çok Satan Ürünler</h2>
          <div className="space-y-4">
            {stats.topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.count} adet satıldı</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">₺{product.revenue.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Son Siparişler */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Son Siparişler</h2>
          <div className="space-y-3">
            {stats.recentOrders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 border-l-4 border-blue-500 bg-gray-50 rounded">
                <div>
                  <p className="font-semibold text-gray-900">#{order.orderNumber.slice(0, 8)}</p>
                  <p className="text-sm text-gray-500">{order.guestName || order.user?.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">₺{order.price.toFixed(2)}</p>
                  <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('tr-TR')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}