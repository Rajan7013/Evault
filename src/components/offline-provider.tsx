'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { WifiOff, Wifi } from 'lucide-react'

interface OfflineContextType {
  isOnline: boolean
  isOfflineReady: boolean
}

const OfflineContext = createContext<OfflineContextType>({
  isOnline: true,
  isOfflineReady: false
})

export function OfflineProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(true)
  const [isOfflineReady, setIsOfflineReady] = useState(false)
  const [showNotification, setShowNotification] = useState(false)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
    }
    
    const handleOffline = () => {
      setIsOnline(false)
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 5000)
    }

    setIsOnline(navigator.onLine)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Register service worker for offline support
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(() => setIsOfflineReady(true))
        .catch(console.error)
    }

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <OfflineContext.Provider value={{ isOnline, isOfflineReady }}>
      {children}
      
      {showNotification && (
        <div className={`fixed top-16 right-4 z-50 p-3 rounded-lg shadow-lg transition-all duration-300 ${
          isOnline 
            ? 'bg-green-500 text-white' 
            : 'bg-red-500 text-white'
        }`}>
          <div className="flex items-center gap-2">
            {isOnline ? (
              <>
                <Wifi className="h-4 w-4" />
                <span>Back online</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4" />
                <span>You're offline</span>
              </>
            )}
          </div>
        </div>
      )}
    </OfflineContext.Provider>
  )
}

export const useOffline = () => useContext(OfflineContext)