import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { AuthUser, LoginCredentials } from '../types/auth.types'

type AuthState = {
  accessToken: string | null
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => void
  user: AuthUser | null
}

const demoUsers: Record<string, AuthUser> = {
  'admin@app.com': {
    id: '1',
    name: 'Admin User',
    email: 'admin@app.com',
    role: 'admin',
  },
  'user@app.com': {
    id: '2',
    name: 'Standard User',
    email: 'user@app.com',
    role: 'user',
  },
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      isAuthenticated: false,
      user: null,
      login: async ({ email }) => {
        const user = demoUsers[email] ?? demoUsers['user@app.com']

        set({
          accessToken: `demo-token-${user.role}`,
          isAuthenticated: true,
          user,
        })
      },
      logout: () => {
        set({
          accessToken: null,
          isAuthenticated: false,
          user: null,
        })
      },
    }),
    {
      name: 'starter-auth',
      partialize: (state) => ({
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    },
  ),
)
