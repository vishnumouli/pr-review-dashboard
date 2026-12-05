import { Link } from 'react-router'
import { formatDate, timeAgo } from '../lib/time.ts'
import type { Review } from '../types'
import StatusBadge from './StatusBadge.tsx'

function findingsLabel({ status, findingsCount }: Review) {
  if (status !== 'reviewed') return '—'
  if (findingsCount === 0) return 'No findings'
  return `${findingsCount} finding${findingsCount === 1 ? '' : 's'}`
}

export default function ReviewRow({ review }: { review: Review }) {
  return (
    <li className="relative grid gap-x-6 gap-y-2 px-5 py-4 hover:bg-canvas has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-accent sm:grid-cols-[minmax(0,1fr)_7rem_6.5rem_6.5rem] sm:items-center">
      <div className="min-w-0">
        <p className="truncate font-medium" title={review.title}>
          <Link to={`/reviews/${review.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {review.title}
          </Link>{' '}
          <span className="font-normal text-muted">#{review.number}</span>
        </p>
        <p className="mt-0.5 truncate font-mono text-[13px] text-muted">{review.repo}</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted sm:contents">
        <div>
          <StatusBadge status={review.status} />
        </div>
        <span className="tabular-nums">{findingsLabel(review)}</span>
        <time dateTime={review.updatedAt} title={formatDate(review.updatedAt)} className="sm:text-right">
          {timeAgo(review.updatedAt)}
        </time>
      </div>
    </li>
  )
}
