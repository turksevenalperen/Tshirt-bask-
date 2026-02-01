/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'

import { LogOut, Package, BarChart3, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' })
      toast.success('Çıkış yapıldı')
      router.push('/admin/giris')
    } catch (error) {
      toast.error('Çıkış yapılamadı')
    }
  }

  const menuItems = [
    { href: '/admin/siparisler', icon: ShoppingBag, label: 'Siparişler' },
    { href: '/admin/envanter', icon: Package, label: 'Envanter' },
    { href: '/admin/istatistikler', icon: BarChart3, label: 'İstatistikler' },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Package className="w-8 h-8 text-blue-600" />
                <span className="font-bold text-xl">Admin Panel</span>
              </div>

              {/* Menu Links */}
              <div className="hidden md:flex items-center gap-1">
                {menuItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                        isActive
                          ? 'bg-blue-100 text-blue-600 font-semibold'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
            >
              <LogOut className="w-5 h-5" />
              Çıkış Yap
            </button>
          </div>
        </div>
      </nav>

      {children}
    </div>
  )
}