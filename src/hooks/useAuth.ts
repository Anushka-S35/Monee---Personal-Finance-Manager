import { useState, useEffect } from 'react'
import { isSupabaseConfigured, supabase } from '@/services/supabase'
import { initializeUserProfile } from '@/db'

interface User {
  id: string
  email?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Initialize with mock user for local development
        if (!isSupabaseConfigured) {
          const storedId = localStorage.getItem('userId')
          const mockUserId = 'local-user-' + (storedId || Math.random().toString(36).substring(7))
          localStorage.setItem('userId', mockUserId.replace('local-user-', ''))
          
          await initializeUserProfile(mockUserId, 100000)
          setUser({ id: mockUserId })
          setLoading(false)
          return
        }

        // Try to get current session from Supabase
        if (supabase) {
          const { data: { session } } = await supabase.auth.getSession()
          if (session?.user) {
            await initializeUserProfile(session.user.id)
            setUser({ id: session.user.id, email: session.user.email })
          }
          setLoading(false)

          // Listen for auth changes
          const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (session?.user) {
              await initializeUserProfile(session.user.id)
              setUser({ id: session.user.id, email: session.user.email })
            } else {
              setUser(null)
            }
          })

          return () => subscription?.unsubscribe()
        }
      } catch (err) {
        console.error('Auth initialization error:', err)
        // Fallback to local mode
        const mockUserId = 'local-user-' + Math.random().toString(36).substring(7)
        localStorage.setItem('userId', mockUserId.replace('local-user-', ''))
        try {
          await initializeUserProfile(mockUserId, 100000)
          setUser({ id: mockUserId })
        } catch (e) {
          console.error('Failed to initialize profile:', e)
        }
        setLoading(false)
      }
    }

    let unsubscribe: (() => void) | undefined
    initAuth().then(cleanup => {
      if (cleanup) unsubscribe = cleanup
    })

    return () => {
      if (unsubscribe) unsubscribe()
    }
  }, [])

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
    setUser(null)
  }

  return { user, loading, logout }
}
