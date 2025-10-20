'use client'

// Suppress empty object console errors
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const originalError = console.error
  console.error = (...args: any[]) => {
    // Skip empty object errors
    if (args.length === 1 && typeof args[0] === 'object' && args[0] !== null && Object.keys(args[0]).length === 0) {
      return
    }
    originalError.apply(console, args)
  }
}