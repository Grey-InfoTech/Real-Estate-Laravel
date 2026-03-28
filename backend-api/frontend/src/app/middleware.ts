import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Protect /protected route by checking for Laravel Sanctum session cookie
  const hasSession = request.cookies.has('laravel_session');
  if (request.nextUrl.pathname.startsWith('/protected') && !hasSession) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/protected'],
};
