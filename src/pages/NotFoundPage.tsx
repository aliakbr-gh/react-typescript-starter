import { Link } from 'react-router-dom'

import { PageHeader } from '../shared/components/PageHeader'

export function NotFoundPage() {
  return (
    <section className="empty-state">
      <PageHeader
        eyebrow="404"
        title="Page not found"
        description="The route you requested does not exist in this application."
      />
      <Link to="/dashboard" className="button">
        Go home
      </Link>
    </section>
  )
}
