/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// GET - Kullanıcının tüm adreslerini getir
export async function GET(request: NextRequest) {
  try {
    const userToken = request.cookies.get('user_token')?.value

    if (!userToken) {
      return NextResponse.json({ error: 'Oturum bulunamadı' }, { status: 401 })
    }

    const addresses = await prisma.address.findMany({
      where: { userId: userToken },
      orderBy: [
        { isDefault: 'desc' },
        { createdAt: 'desc' }
      ]
    })

    return NextResponse.json(addresses)
  } catch (error: any) {
    console.error('Addresses fetch error:', error)
    return NextResponse.json({ error: 'Adresler getirilemedi' }, { status: 500 })
  }
}

// POST - Yeni adres ekle
export async function POST(request: NextRequest) {
  try {
    const userToken = request.cookies.get('user_token')?.value

    if (!userToken) {
      return NextResponse.json({ error: 'Oturum bulunamadı' }, { status: 401 })
    }

    const body = await request.json()
    const { title, name, phone, address, city, district, isDefault } = body

    if (!title || !name || !phone || !address || !city || !district) {
      return NextResponse.json({ error: 'Tüm alanlar zorunludur' }, { status: 400 })
    }

    // Eğer varsayılan adres ise, diğerlerini varsayılan olmaktan çıkar
    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId: userToken },
        data: { isDefault: false }
      })
    }

    const newAddress = await prisma.address.create({
      data: {
        userId: userToken,
        title,
        name,
        phone,
        address,
        city,
        district,
        isDefault: isDefault || false
      }
    })

    return NextResponse.json(newAddress)
  } catch (error: any) {
    console.error('Address creation error:', error)
    return NextResponse.json({ error: 'Adres eklenemedi' }, { status: 500 })
  }
}