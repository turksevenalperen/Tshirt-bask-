/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function PATCH(request: NextRequest) {
  try {
    const userToken = request.cookies.get('user_token')?.value

    if (!userToken) {
      return NextResponse.json({ error: 'Oturum bulunamadı' }, { status: 401 })
    }

    const { name, phone } = await request.json()

    if (!name || !phone) {
      return NextResponse.json({ error: 'Tüm alanlar zorunludur' }, { status: 400 })
    }

    const user = await prisma.user.update({
      where: { id: userToken },
      data: { name, phone }
    })

    return NextResponse.json({ success: true, user })
  } catch (error: any) {
    console.error('Profile update error:', error)
    return NextResponse.json({ error: 'Profil güncellenemedi' }, { status: 500 })
  }
}