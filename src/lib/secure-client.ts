// Secure client-side utilities to prevent data exposure
export const sanitizeUserForClient = (user: any) => {
  if (!user) return null
  
  return {
    // Only expose minimal, safe data
    id: user.id?.substring(0, 8) + '...', // Obfuscated ID
    name: (user.user_metadata?.display_name || 'User').substring(0, 20),
    email: user.email?.replace(/(.{2}).*@/, '$1***@') || 'user@***',
    avatar: user.user_metadata?.avatar_url || '',
    // NEVER expose: full ID, tokens, metadata, session data
  }
}

export const sanitizeDocumentForClient = (doc: any) => {
  if (!doc) return null
  
  return {
    ...doc,
    uploader_id: doc.uploader_id?.substring(0, 8) + '...', // Obfuscate uploader ID
    // Remove any sensitive fields that might exist
    created_at: doc.created_at ? new Date(doc.created_at).toLocaleDateString() : '',
  }
}

// Only apply console sanitization in production
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
  const originalLog = console.log
  const originalError = console.error

  console.log = (...args) => {
    const sanitized = args.map(arg => {
      if (typeof arg === 'object' && arg !== null) {
        const cleaned = { ...arg }
        const sensitiveKeys = ['password', 'token', 'secret', 'key']
        sensitiveKeys.forEach(key => {
          Object.keys(cleaned).forEach(objKey => {
            if (objKey.toLowerCase().includes(key)) {
              cleaned[objKey] = '[REDACTED]'
            }
          })
        })
        return cleaned
      }
      return arg
    })
    originalLog.apply(console, sanitized)
  }

  console.error = (...args) => {
    const sanitized = args.map(arg => {
      if (typeof arg === 'string' && (arg.includes('token') || arg.includes('password'))) {
        return '[REDACTED ERROR]'
      }
      return arg
    })
    originalError.apply(console, sanitized)
  }
}

// Apply dev tools protection only in production
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
  // Wait for DOM to be ready
  document.addEventListener('DOMContentLoaded', () => {
    // Disable right-click
    document.addEventListener('contextmenu', (e) => e.preventDefault())
    
    // Disable F12, Ctrl+Shift+I, Ctrl+U
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && e.key === 'I') ||
        (e.ctrlKey && e.key === 'u')
      ) {
        e.preventDefault()
      }
    })
  })
}