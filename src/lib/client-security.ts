// Client-side security utilities
export const sanitizeInput = (input: string, maxLength = 200): string => {
  return input
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/[<>'"&]/g, '') // Remove dangerous characters
    .substring(0, maxLength)
    .trim()
}

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email) && email.length <= 100
}

export const validateFileType = (file: File): boolean => {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'image/gif',
    'text/plain',
    'text/csv'
  ]
  
  return allowedTypes.includes(file.type) && file.size <= 10 * 1024 * 1024 // 10MB max
}

export const obfuscateUserId = (userId: string): string => {
  // Never expose full user IDs in client
  return userId.substring(0, 8) + '...'
}

// Rate limiting for client actions
const actionCounts = new Map<string, { count: number; resetTime: number }>()

export const checkClientRateLimit = (action: string, limit = 5, windowMs = 60000): boolean => {
  const now = Date.now()
  const key = `${action}_${now}`
  const current = actionCounts.get(action)
  
  if (!current || now > current.resetTime) {
    actionCounts.set(action, { count: 1, resetTime: now + windowMs })
    return true
  }
  
  if (current.count >= limit) {
    return false
  }
  
  current.count++
  return true
}