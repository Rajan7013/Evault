import DOMPurify from 'isomorphic-dompurify'

// Input validation schemas
export const validateDocumentInput = (data: any) => {
  const errors: string[] = []
  
  if (!data.title || data.title.length > 200) {
    errors.push('Title must be 1-200 characters')
  }
  
  if (!data.description || data.description.length > 1000) {
    errors.push('Description must be 1-1000 characters')
  }
  
  if (!data.course || !['B.Tech', 'M.Tech', 'MBA', 'MCA'].includes(data.course)) {
    errors.push('Invalid course')
  }
  
  return errors
}

// Sanitize HTML content
export const sanitizeHtml = (content: string): string => {
  return DOMPurify.sanitize(content, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: []
  })
}

// Rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

export const checkRateLimit = (userId: string, limit = 10, windowMs = 60000): boolean => {
  const now = Date.now()
  const userLimit = rateLimitStore.get(userId)
  
  if (!userLimit || now > userLimit.resetTime) {
    rateLimitStore.set(userId, { count: 1, resetTime: now + windowMs })
    return true
  }
  
  if (userLimit.count >= limit) {
    return false
  }
  
  userLimit.count++
  return true
}

// Validate user permissions
export const validateUserPermission = (userId: string, resourceOwnerId: string): boolean => {
  return userId === resourceOwnerId
}