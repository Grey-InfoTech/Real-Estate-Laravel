import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Example: Protect /protected route
  if (request.nextUrl.pathname.startsWith('/protected')) {
    // Here you would check authentication, e.g., by cookie or session
    // For demo, always allow
    // Redirect to /login if not authenticated
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/protected'],
};

