'use client';

// Suppress console errors in development
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const originalError = console.error;
  console.error = (...args) => {
    // Suppress empty object errors
    if (args[0] && typeof args[0] === 'object' && Object.keys(args[0]).length === 0) {
      return;
    }
    
    // Suppress specific error patterns
    const errorStr = String(args[0]);
    const suppressPatterns = [
      'Failed to initialize viewer',
      'Error fetching comments',
      'Error tracking view',
      'TypeError: Failed to fetch'
    ];
    
    if (suppressPatterns.some(pattern => errorStr.includes(pattern))) {
      return;
    }
    
    originalError.apply(console, args);
  };
}

export {};