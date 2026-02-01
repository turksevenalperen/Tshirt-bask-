/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { sendOrderEmail } from '@/lib/email'

export async function GET(request: NextRequest) {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Admin orders fetch error:', error)
    return NextResponse.json(
      { error: 'Siparişler getirilemedi' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { orderId, status } = await request.json()

    if (!orderId || !status) {
      return NextResponse.json(
        { error: 'Eksik parametreler' },
        { status: 400 }
      )
    }

    // Siparişi güncelle
    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: { user: true },
    })

    // Müşteriye email gönder
    const emailTo = order.userId 
      ? order.user?.email 
      : order.guestEmail

    if (emailTo) {
      await sendOrderEmail(emailTo, order.orderNumber, status)
    }

    // Admin'e de bildirim gönder
    await sendOrderEmail(
      process.env.EMAIL_SERVER_USER!,
      order.orderNumber,
      status
    )

    return NextResponse.json({ success: true, order })
  } catch (error) {
    console.error('Order update error:', error)
    return NextResponse.json(
      { error: 'Sipariş güncellenemedi' },
      { status: 500 }
    )
  }
}