'use client'

// Enhanced error tracking for all types of errors
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  
  // Track fetch/network errors
  const originalFetch = window.fetch
  window.fetch = async (...args) => {
    try {
      const response = await originalFetch(...args)
      
      if (!response.ok) {
        fetch('/api/terminal-log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'NETWORK_ERROR',
            data: {
              url: args[0],
              status: response.status,
              statusText: response.statusText
            },
            timestamp: new Date().toISOString()
          })
        }).catch(() => {})
      }
      
      return response
    } catch (error) {
      fetch('/api/terminal-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'NETWORK_ERROR',
          data: {
            url: args[0],
            error: error instanceof Error ? error.message : 'Network error'
          },
          timestamp: new Date().toISOString()
        })
      }).catch(() => {})
      
      throw error
    }
  }

  // Track Next.js router errors
  if (typeof window !== 'undefined') {
    window.addEventListener('routeChangeError', (error: any) => {
      fetch('/api/terminal-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'ROUTER_ERROR',
          data: {
            message: error.message || 'Route change error',
            url: window.location.href
          },
          timestamp: new Date().toISOString()
        })
      }).catch(() => {})
    })
  }

  // Track component mount/unmount errors
  const originalCreateElement = React.createElement
  if (typeof React !== 'undefined') {
    React.createElement = function(...args) {
      try {
        return originalCreateElement.apply(this, args)
      } catch (error) {
        fetch('/api/terminal-log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'COMPONENT_ERROR',
            data: {
              message: error instanceof Error ? error.message : 'Component error',
              component: args[0]?.name || 'Unknown component'
            },
            timestamp: new Date().toISOString()
          })
        }).catch(() => {})
        
        throw error
      }
    }
  }
}