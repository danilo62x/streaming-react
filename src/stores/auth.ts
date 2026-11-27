import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  role?: string
}

/** Suggested demo account shown on the login screen. Any email/password works. */
export const DEMO_CREDENTIALS = { email: 'admin@stream.com', password: 'demo123' }

interface AuthState {
  user: User | null
  isAuthenticated: () => boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (patch: Partial<User>) => void
}

function nameFromEmail(email: string): string {
  const raw = email.split('@')[0].replace(/[._-]/g, ' ') || 'Usuário'
  return raw.charAt(0).toUpperCase() + raw.slice(1)
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated() {
        return get().user !== null
      },
      // Mock auth: any non-empty email/password logs in.
      async login(email, password) {
        await new Promise((r) => setTimeout(r, 400))
        if (!email || !password) return false
        set({
          user: {
            id: 1,
            name: nameFromEmail(email),
            email,
            avatar: 'https://i.pravatar.cc/240?img=12',
            role: 'Gestor de conteúdo',
          },
        })
        return true
      },
      async register(name, email, password) {
        await new Promise((r) => setTimeout(r, 400))
        if (!name || !email || !password) return false
        set({
          user: { id: 1, name, email, avatar: 'https://i.pravatar.cc/240?img=12', role: 'Gestor de conteúdo' },
        })
        return true
      },
      logout() {
        set({ user: null })
      },
      updateProfile(patch) {
        const user = get().user
        if (!user) return
        set({ user: { ...user, ...patch } })
      },
    }),
    { name: 'st-auth', partialize: (s) => ({ user: s.user }) }
  )
)
