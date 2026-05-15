import { NavLink, Outlet } from 'react-router-dom'

import { useAuthStore } from '../../features/auth/store/auth.store'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'

export function AppLayout() {
  const logout = useAuthStore((state) => state.logout)
  const user = useAuthStore((state) => state.user)

  return (
    <div className="app-shell">
      <aside className="app-sidebar" aria-label="Main navigation">
        <div>
          <p className="app-kicker">React TypeScript</p>
          <h1 className="app-brand">Enterprise Starter</h1>
        </div>

        <nav className="app-nav">
          <NavLink to="/dashboard" className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            Admin
          </NavLink>
        </nav>

        <div className="app-user">
          {user ? (
            <>
              <span>{user.name}</span>
              <small>{user.role}</small>
              <button type="button" onClick={logout}>
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/login" className="app-nav__link">
              Sign in
            </NavLink>
          )}
        </div>
      </aside>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
