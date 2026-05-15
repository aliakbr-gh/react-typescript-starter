import { Link } from 'react-router-dom'

import { PageHeader } from '../shared/components/PageHeader'

export function UnauthorizedPage() {
  return (
    <section className="empty-state">
      <PageHeader
        eyebrow="403"
        title="Unauthorized"
        description="Your current role does not have permission to view this page."
      />
      <Link to="/dashboard" className="button">
        Back to dashboard
      </Link>
    </section>
  )
}
