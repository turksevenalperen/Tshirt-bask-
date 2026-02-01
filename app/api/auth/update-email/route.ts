/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function PATCH(request: NextRequest) {
  try {
    const userToken = request.cookies.get('user_token')?.value

    if (!userToken) {
      return NextResponse.json({ error: 'Oturum bulunamadı' }, { status: 401 })
    }

    const { newEmail, password } = await request.json()

    if (!newEmail || !password) {
      return NextResponse.json({ error: 'Tüm alanlar zorunludur' }, { status: 400 })
    }

    // Kullanıcıyı bul
    const user = await prisma.user.findUnique({
      where: { id: userToken }
    })

    if (!user || !user.password) {
      return NextResponse.json({ error: 'Kullanıcı bulunamadı' }, { status: 404 })
    }

    // Şifre kontrolü
    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Geçersiz şifre' }, { status: 401 })
    }

    // Email kullanımda mı kontrol et
    const emailExists = await prisma.user.findUnique({
      where: { email: newEmail }
    })

    if (emailExists && emailExists.id !== userToken) {
      return NextResponse.json({ error: 'Bu email zaten kullanılıyor' }, { status: 400 })
    }

    // Email'i güncelle
    const updatedUser = await prisma.user.update({
      where: { id: userToken },
      data: { email: newEmail }
    })

    return NextResponse.json({ success: true, user: updatedUser })
  } catch (error: any) {
    console.error('Email update error:', error)
    return NextResponse.json({ error: 'Email güncellenemedi' }, { status: 500 })
  }
}