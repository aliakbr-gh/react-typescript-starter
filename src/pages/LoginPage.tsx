import type { FormEvent } from 'react'
import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { useAuthStore } from '../features/auth/store/auth.store'

type LocationState = {
  from?: {
    pathname?: string
  }
}

export function LoginPage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const login = useAuthStore((state) => state.login)
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@app.com')
  const [password, setPassword] = useState('password')

  const locationState = location.state as LocationState | null
  const redirectTo = locationState?.from?.pathname ?? '/dashboard'

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await login({ email, password })
    navigate(redirectTo, { replace: true })
  }

  return (
    <section className="login-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div>
          <p className="app-kicker">Welcome</p>
          <h2>Sign in</h2>
          <p>Try admin@app.com or user@app.com with any password.</p>
        </div>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
        </label>

        <button type="submit" className="button">
          Sign in
        </button>
      </form>
    </section>
  )
}
