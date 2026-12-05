import { Link } from 'react-router'
import type { Finding } from '../types'
import SeverityBadge from './SeverityBadge.tsx'

export default function FindingRow({ finding }: { finding: Finding }) {
  return (
    <li className="relative px-5 py-4 hover:bg-canvas has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-accent">
      <div className="flex items-start gap-3">
        <div className="w-16 shrink-0">
          <SeverityBadge severity={finding.severity} />
        </div>
        <div className="min-w-0">
          <Link
            to={`/reviews/${finding.reviewId}/findings/${finding.id}`}
            className="font-medium after:absolute after:inset-0 focus-visible:outline-none"
          >
            {finding.title}
          </Link>
          <p className="mt-1 text-sm text-muted">{finding.summary}</p>
          <p className="mt-2 truncate font-mono text-xs text-muted">
            {finding.file}:{finding.highlight[0]}
          </p>
        </div>
      </div>
    </li>
  )
}
