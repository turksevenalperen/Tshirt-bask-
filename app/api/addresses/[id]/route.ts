/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// PATCH - Adresi güncelle
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userToken = request.cookies.get('user_token')?.value

    if (!userToken) {
      return NextResponse.json({ error: 'Oturum bulunamadı' }, { status: 401 })
    }

    const body = await request.json()
    const { title, name, phone, address, city, district, isDefault } = body

    // Eğer varsayılan adres yapılıyorsa, diğerlerini varsayılan olmaktan çıkar
    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId: userToken },
        data: { isDefault: false }
      })
    }

    const updatedAddress = await prisma.address.update({
      where: { 
        id: params.id,
        userId: userToken // Güvenlik: sadece kendi adresini güncelleyebilir
      },
      data: {
        title,
        name,
        phone,
        address,
        city,
        district,
        isDefault
      }
    })

    return NextResponse.json(updatedAddress)
  } catch (error: any) {
    console.error('Address update error:', error)
    return NextResponse.json({ error: 'Adres güncellenemedi' }, { status: 500 })
  }
}

// DELETE - Adresi sil
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userToken = request.cookies.get('user_token')?.value

    if (!userToken) {
      return NextResponse.json({ error: 'Oturum bulunamadı' }, { status: 401 })
    }

    await prisma.address.delete({
      where: { 
        id: params.id,
        userId: userToken
      }
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Address deletion error:', error)
    return NextResponse.json({ error: 'Adres silinemedi' }, { status: 500 })
  }
}