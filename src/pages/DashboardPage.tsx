import { Link } from 'react-router-dom'

import { useAuthStore } from '../features/auth/store/auth.store'
import { PageHeader } from '../shared/components/PageHeader'

export function DashboardPage() {
  const user = useAuthStore((state) => state.user)

  return (
    <section className="page-stack">
      <PageHeader
        eyebrow="Protected"
        title="Dashboard"
        description="This route is available to every authenticated role."
      />

      <div className="panel-grid">
        <article className="panel">
          <span className="panel__label">Signed in as</span>
          <strong>{user?.name}</strong>
          <p>{user?.email}</p>
        </article>
        <article className="panel">
          <span className="panel__label">Current role</span>
          <strong>{user?.role}</strong>
          <p>Use this role in route guards, menus, and feature permissions.</p>
        </article>
      </div>

      <div className="action-row">
        <Link to="/admin" className="button">
          Open admin route
        </Link>
      </div>
    </section>
  )
}
