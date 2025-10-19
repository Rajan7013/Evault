
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authCookie = request.cookies.get('firebaseAuth');

  const publicRoutes = ['/login', '/signup', '/forgot-password'];
  const isPublicRoute = publicRoutes.some(path => pathname.startsWith(path));

  // If user is authenticated
  if (authCookie) {
    // If they try to access a public route (like login), redirect them to the home page
    if (isPublicRoute) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    // Otherwise, let them proceed
    return NextResponse.next();
  }

  // If user is not authenticated
  // and trying to access a protected route
  if (!isPublicRoute) {
    // Redirect them to the login page
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user is not authenticated and is on a public route, let them proceed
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
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
