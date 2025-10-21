// Server-side API security utilities
import { NextRequest } from 'next/server'
import { supabase } from './supabase'

export async function validateUserSession(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader?.startsWith('Bearer ')) {
      return { user: null, error: 'No authorization header' }
    }

    const token = authHeader.split(' ')[1]
    const { data: { user }, error } = await supabase.auth.getUser(token)
    
    if (error || !user) {
      return { user: null, error: 'Invalid token' }
    }

    return { user, error: null }
  } catch (error) {
    return { user: null, error: 'Session validation failed' }
  }
}

export function validateRequestOrigin(request: NextRequest) {
  const origin = request.headers.get('origin')
  const referer = request.headers.get('referer')
  const allowedOrigins = [
    'http://localhost:9002',
    'https://your-domain.com' // Add your production domain
  ]
  
  if (!origin || !allowedOrigins.includes(origin)) {
    return false
  }
  
  return true
}

export function sanitizeApiResponse(data: any) {
  if (Array.isArray(data)) {
    return data.map(item => sanitizeApiResponse(item))
  }
  
  if (typeof data === 'object' && data !== null) {
    const sanitized = { ...data }
    
    // Remove sensitive fields
    const sensitiveFields = ['password', 'token', 'secret', 'private_key', 'session']
    sensitiveFields.forEach(field => {
      delete sanitized[field]
    })
    
    // Obfuscate user IDs
    if (sanitized.user_id) {
      sanitized.user_id = sanitized.user_id.substring(0, 8) + '...'
    }
    if (sanitized.uploader_id) {
      sanitized.uploader_id = sanitized.uploader_id.substring(0, 8) + '...'
    }
    
    return sanitized
  }
  
  return data
}

export function logSecurityEvent(event: string, details: any, request: NextRequest) {
  const ip = request.ip || 'unknown'
  const userAgent = request.headers.get('user-agent') || 'unknown'
  
  console.warn(`[SECURITY] ${event}`, {
    ip,
    userAgent: userAgent.substring(0, 100), // Limit length
    details: typeof details === 'object' ? JSON.stringify(details).substring(0, 200) : details,
    timestamp: new Date().toISOString()
  })
}