/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'

// Demo admin credentials - Production'da DB'den çekilmeli
const ADMIN_EMAIL = 'admin@test.com'
const ADMIN_PASSWORD = 'admin123' // Hashlenmiş olmalı

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Basit validasyon - Demo amaçlı
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const response = NextResponse.json({ success: true })
      
      // Cookie set et
      response.cookies.set('admin_token', process.env.NEXTAUTH_SECRET!, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 gün
      })

      return response
    }

    return NextResponse.json(
      { error: 'Geçersiz email veya şifre' },
      { status: 401 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Giriş işlemi başarısız' },
      { status: 500 }
    )
  }
}