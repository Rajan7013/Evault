// Simple auth storage utility
const AUTH_KEY = 'acadeshare-user'

export function saveUser(user: any) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user))
  }
}

export function getStoredUser() {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(AUTH_KEY)
    return stored ? JSON.parse(stored) : null
  }
  return null
}

export function clearStoredUser() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_KEY)
  }
}