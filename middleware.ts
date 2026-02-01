import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Admin giriş sayfasını koru
  if (pathname === '/admin/giris') {
    return NextResponse.next()
  }

  // Admin rotalarını koru
  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get('admin_token')?.value
    if (!token || token !== process.env.NEXTAUTH_SECRET) {
      return NextResponse.redirect(new URL('/admin/giris', request.url))
    }
  }

  // Kullanıcı giriş/kayıt sayfaları - zaten giriş yapmışsa ana sayfaya yönlendir
  if (pathname === '/giris' || pathname === '/kayit') {
    const userToken = request.cookies.get('user_token')?.value
    if (userToken) {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  // Profil sayfasını koru
  if (pathname.startsWith('/profil')) {
    const userToken = request.cookies.get('user_token')?.value
    if (!userToken) {
      return NextResponse.redirect(new URL('/giris', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/profil/:path*', '/giris', '/kayit'],
}