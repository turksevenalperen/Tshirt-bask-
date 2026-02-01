/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// PATCH - Varsayılan adres yap
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userToken = request.cookies.get('user_token')?.value

    if (!userToken) {
      return NextResponse.json({ error: 'Oturum bulunamadı' }, { status: 401 })
    }

    // Önce tüm adresleri varsayılan olmaktan çıkar
    await prisma.address.updateMany({
      where: { userId: userToken },
      data: { isDefault: false }
    })

    // Seçilen adresi varsayılan yap
    const address = await prisma.address.update({
      where: { 
        id: params.id,
        userId: userToken
      },
      data: { isDefault: true }
    })

    return NextResponse.json(address)
  } catch (error: any) {
    console.error('Default address error:', error)
    return NextResponse.json({ error: 'Varsayılan adres güncellenemedi' }, { status: 500 })
  }
}