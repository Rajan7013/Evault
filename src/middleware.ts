import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Rate limiting store (in production, use Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

export function middleware(request: NextRequest) {
  const ip = request.ip || 'anonymous'
  const now = Date.now()
  const userAgent = request.headers.get('user-agent') || ''
  
  // Block suspicious requests
  if (isSuspiciousRequest(request) || isBot(userAgent)) {
    return new NextResponse('Forbidden', { status: 403 })
  }
  
  // Rate limiting
  const userLimit = rateLimitStore.get(ip)
  if (!userLimit || now > userLimit.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + 60000 }) // 1 minute window
  } else if (userLimit.count >= 50) { // Reduced to 50 requests per minute
    return new NextResponse('Rate limit exceeded', { status: 429 })
  } else {
    userLimit.count++
  }
  
  // Security headers
  const response = NextResponse.next()
  
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  
  // CSP header
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://*.supabase.co;"
  )
  
  return response
}

// Security helper functions
function isBot(userAgent: string): boolean {
  const botPatterns = /bot|crawler|spider|scraper|hack/i
  return botPatterns.test(userAgent)
}

function isSuspiciousRequest(request: NextRequest): boolean {
  const suspiciousPatterns = [
    /\.\.\//, // Path traversal
    /<script/i, // XSS attempts
    /union.*select/i, // SQL injection
    /drop.*table/i, // SQL injection
    /exec|eval|system/i, // Code injection
  ]
  
  const url = request.url
  const userAgent = request.headers.get('user-agent') || ''
  
  return suspiciousPatterns.some(pattern => 
    pattern.test(url) || pattern.test(userAgent)
  )
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}