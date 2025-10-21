import { useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { saveUser, getStoredUser, clearStoredUser } from '@/lib/auth-storage'

// Global state to persist user across page loads
let globalUser: User | null = getStoredUser()
let isInitialized = false

export function useAuth() {
  const [user, setUser] = useState<User | null>(globalUser)
  const [loading, setLoading] = useState(!isInitialized)

  useEffect(() => {
    if (isInitialized) {
      setUser(globalUser)
      setLoading(false)
      return
    }

    // Initialize auth state once
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        globalUser = session?.user ?? null
        if (globalUser) {
          saveUser(globalUser)
        } else {
          clearStoredUser()
        }
        setUser(globalUser)
        isInitialized = true
        setLoading(false)
      } catch (error) {
        console.error('Auth init error:', error)
        globalUser = null
        clearStoredUser()
        setUser(null)
        isInitialized = true
        setLoading(false)
      }
    }

    initAuth()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        globalUser = session?.user ?? null
        if (globalUser) {
          saveUser(globalUser)
        } else {
          clearStoredUser()
        }
        setUser(globalUser)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email: string, password: string, displayName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName }
      }
    })
    return { data, error }
  }

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (data.user && !error) {
        globalUser = data.user
        saveUser(data.user)
        setUser(data.user)
      }
      return { data, error }
    } catch (err) {
      return { data: null, error: err }
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    globalUser = null
    clearStoredUser()
    setUser(null)
    return { error }
  }

  const resetPassword = async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email)
    return { data, error }
  }

  return {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    resetPassword,
  }
}