// Data protection utilities to prevent data exposure
export const sanitizeUserData = (user: any) => {
  if (!user) return null
  
  return {
    id: user.id?.substring(0, 8) + '...', // Obfuscate ID
    email: user.email?.replace(/(.{2}).*@/, '$1***@'), // Obfuscate email
    name: user.user_metadata?.display_name || 'User',
    // Never expose: full ID, tokens, sensitive metadata
  }
}

export const sanitizeDocument = (doc: any) => {
  if (!doc) return null
  
  return {
    ...doc,
    uploader_id: doc.uploader_id?.substring(0, 8) + '...', // Obfuscate uploader ID
    // Keep other fields as they're public
  }
}

// Prevent bulk data extraction
export const limitQueryResults = (data: any[], maxResults = 50) => {
  return data.slice(0, maxResults)
}

// Remove sensitive fields from client responses
export const stripSensitiveFields = (obj: any) => {
  const sensitive = ['password', 'token', 'secret', 'key', 'private']
  const cleaned = { ...obj }
  
  Object.keys(cleaned).forEach(key => {
    if (sensitive.some(s => key.toLowerCase().includes(s))) {
      delete cleaned[key]
    }
  })
  
  return cleaned
}