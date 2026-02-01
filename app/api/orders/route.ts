/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { sendOrderEmail } from "@/lib/email"
import prisma from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      imageUrl,
      size,
      quantity,
      price,
      productId,
      guestName,
      guestEmail, // Formdan gelen mail (yturkseven@gmail.com buraya düşer)
      guestPhone,
      guestAddress,
      guestCity,
      guestDistrict,
      userId,
    } = body

    // 1. Validasyonlar
    if (!imageUrl || !size) {
      return NextResponse.json({ error: 'Resim ve beden zorunlu' }, { status: 400 })
    }

    if (!productId) {
      return NextResponse.json({ error: 'Ürün seçimi zorunlu' }, { status: 400 })
    }

    if (!userId && !guestEmail) {
      return NextResponse.json({ error: 'Email zorunlu' }, { status: 400 })
    }

    // 2. Ürünü bul
    const product = await prisma.product.findUnique({
      where: { slug: productId }
    })

    if (!product) {
      return NextResponse.json({ error: 'Ürün bulunamadı' }, { status: 404 })
    }

    if (product.stock < 1) {
      return NextResponse.json({ error: 'Stokta yok' }, { status: 400 })
    }

    // 3. Siparişi veritabanında oluştur
    const order = await prisma.order.create({
      data: {
        imageUrl,
        size,
        quantity: quantity || 1,
        price: product.price,
        productId: product.id,
        ...(userId ? { userId } : {
          guestName,
          guestEmail,
          guestPhone,
          guestAddress,
          guestCity,
          guestDistrict,
        }),
      },
    })

    // 4. Stok güncelle
    await prisma.product.update({
      where: { id: product.id },
      data: {
        stock: { decrement: 1 },
        soldCount: { increment: 1 }
      }
    })

    // 5. EMAIL GÖNDERME MANTIĞI (DÜZENLENDİ)
    try {
      // Eğer userId varsa (üye ise) veritabanındaki mailini al, yoksa formdaki guestEmail'i kullan
      let emailTo = guestEmail;

      if (userId) {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (user?.email) {
          emailTo = user.email;
        }
      }
      
      // Sadece ve sadece müşteri mailine gönder
      if (emailTo) {
        console.log(`Mail gönderiliyor: ${emailTo}`); 
        await sendOrderEmail(emailTo, order.orderNumber, 'PENDING');
      }

      // NOT: Senin mailine (EMAIL_SERVER_USER) giden satırı buradan sildim. 
      // Artık sadece yturkseven@gmail.com adresine gider.

    } catch (emailError) {
      console.error('Email gönderimi başarısız:', emailError);
      // Email gitmese bile sipariş oluştuğu için hata döndürmüyoruz
    }

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      orderId: order.id,
    })

  } catch (error: any) {
    console.error('Sipariş hatası:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// GET - Sipariş Takip (Değişmedi)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderNumber = searchParams.get('orderNumber')

    if (!orderNumber) {
      return NextResponse.json({ error: 'Sipariş numarası gerekli' }, { status: 400 })
    }

    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: { 
        user: true,
        product: true
      },
    })

    if (!order) {
      return NextResponse.json({ error: 'Sipariş bulunamadı' }, { status: 404 })
    }

    return NextResponse.json(order)
  } catch (error: any) {
    console.error('Sipariş getirme hatası:', error)
    return NextResponse.json({ error: 'Sipariş getirilemedi' }, { status: 500 })
  }
}