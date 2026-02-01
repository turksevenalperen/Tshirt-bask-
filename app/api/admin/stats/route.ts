/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const range = searchParams.get('range') || 'all'

    // Tarih filtreleme
    let dateFilter = {}
    const now = new Date()

    if (range === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      dateFilter = { createdAt: { gte: weekAgo } }
    } else if (range === 'month') {
      const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
      dateFilter = { createdAt: { gte: monthAgo } }
    }

    // Toplam siparişler
    const totalOrders = await prisma.order.count({
      where: dateFilter
    })

    // Toplam gelir
    const orders = await prisma.order.findMany({
      where: {
        ...dateFilter,
        status: { not: 'CANCELLED' }
      },
      select: { price: true }
    })
    const totalRevenue = orders.reduce((sum: number, order: { price: number }) => sum + order.price, 0)

    // Bekleyen siparişler
    const pendingOrders = await prisma.order.count({
      where: {
        ...dateFilter,
        status: 'PENDING'
      }
    })

    // Tamamlanan siparişler
    const completedOrders = await prisma.order.count({
      where: {
        ...dateFilter,
        status: 'DELIVERED'
      }
    })

    // Toplam müşteriler (unique emails)
    const allOrders = await prisma.order.findMany({
      where: dateFilter,
      select: { 
        guestEmail: true,
        userId: true,
      }
    })
    
    const uniqueEmails = new Set(
      allOrders
        .map((o: { guestEmail: string | null; userId: string | null }) => o.guestEmail || o.userId)
        .filter(Boolean)
    )
    const totalCustomers = uniqueEmails.size

    // Ortalama sipariş değeri
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

    // En çok satan ürünler
    // Not all Prisma adapters support relation fields, so we fetch orders per product manually
    // Use correct model/table name for products (Prisma default: singular, lowercase)
    // Use only the default Prisma model name (singular, lowercase)
    const products = await prisma.product.findMany()
    // Use correct field name for product reference in Order (check your schema, likely 'product_id' or 'productId')
    const productIdField = 'productId' in (await prisma.order.findFirst({}))! ? 'productId' : 'product_id'
    const topProducts = await Promise.all(products.map(async (product: { id: string; name: string }) => {
      const whereClause: any = {
        ...dateFilter,
        status: { not: 'CANCELLED' }
      }
      whereClause[productIdField] = product.id
      const productOrders = await prisma.order.findMany({
        where: whereClause,
        select: { price: true }
      })
      return {
        name: product.name,
        count: productOrders.length,
        revenue: productOrders.reduce((sum: number, order: { price: number }) => sum + order.price, 0)
      }
    }))
    topProducts.sort((a: { count: number }, b: { count: number }) => b.count - a.count)

    // Son siparişler
    const recentOrders = await prisma.order.findMany({
      where: dateFilter,
      include: { user: true },
      orderBy: { createdAt: 'desc' },
      take: 10
    })

    return NextResponse.json({
      totalOrders,
      totalRevenue,
      pendingOrders,
      completedOrders,
      totalCustomers,
      averageOrderValue,
      topProducts,
      recentOrders,
    })
  } catch (error) {
    console.error('Stats fetch error:', error)
    return NextResponse.json(
      { error: 'İstatistikler getirilemedi' },
      { status: 500 }
    )
  }
}