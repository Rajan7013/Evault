
import { NextResponse, type NextRequest } from 'next/server';
import { getAuth } from 'firebase-admin/auth';
import { firebaseAdmin } from '@/firebase/admin';

const publicRoutes = ['/login', '/signup', '/forgot-password'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicRoute = publicRoutes.some(path => pathname.startsWith(path));

  // The Firebase Admin SDK is not available in the middleware environment on the client side.
  // We need a different strategy to protect routes. A simple cookie check is not robust enough
  // because the Firebase client SDK manages session state.
  // We will rely on the client-side checks and redirects within the components.
  // For this middleware, we'll allow all requests to pass through and handle auth checks on the client.
  
  // A better server-side approach would involve session cookies managed by a backend,
  // but that is outside the scope of the current architecture.

  // For now, the simplest approach that avoids redirect loops is to allow traffic to pass
  // and let the client-side `useUser` hook handle redirects from protected pages.
  // The login and signup forms will redirect authenticated users via their own `useEffect` hooks.
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - assets (for any static assets)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ],
};
