// Fallback auth for development when Supabase is not available
export const DEMO_USER = {
  id: 'demo-user-123',
  email: 'demo@acadeshare.com',
  user_metadata: {
    display_name: 'Demo User'
  },
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  aud: 'authenticated',
  role: 'authenticated'
}

export function isDemoMode() {
  return process.env.NODE_ENV === 'development' && 
         (!process.env.NEXT_PUBLIC_SUPABASE_URL || 
          !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
}

export function createDemoAuth() {
  let currentUser: any = null
  let isLoading = false

  return {
    user: currentUser,
    loading: isLoading,
    signUp: async (email: string, password: string, displayName: string) => {
      currentUser = { ...DEMO_USER, email, user_metadata: { display_name: displayName } }
      return { data: { user: currentUser }, error: null }
    },
    signIn: async (email: string, password: string) => {
      currentUser = { ...DEMO_USER, email }
      return { data: { user: currentUser }, error: null }
    },
    signOut: async () => {
      currentUser = null
      return { error: null }
    },
    resetPassword: async (email: string) => {
      return { data: null, error: null }
    }
  }
}