import { PageHeader } from '../shared/components/PageHeader'

export function AdminPage() {
  return (
    <section className="page-stack">
      <PageHeader
        eyebrow="Admin only"
        title="Administration"
        description="Only users with the admin role can access this route."
      />

      <div className="panel-grid">
        <article className="panel">
          <span className="panel__label">Users</span>
          <strong>24</strong>
          <p>Example admin metric placeholder.</p>
        </article>
        <article className="panel">
          <span className="panel__label">Permissions</span>
          <strong>Role based</strong>
          <p>Centralize route and feature access around typed roles.</p>
        </article>
      </div>
    </section>
  )
}
