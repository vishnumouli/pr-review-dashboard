import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router'
import { reviewQuery } from '../api/reviews.ts'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import DetailSkeleton from '../components/DetailSkeleton.tsx'
import EmptyState from '../components/EmptyState.tsx'
import ErrorState from '../components/ErrorState.tsx'
import FindingRow from '../components/FindingRow.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import { formatDate, timeAgo } from '../lib/time.ts'
import type { ReviewStatus } from '../types'

const noFindings: Record<ReviewStatus, [string, string]> = {
  reviewed: ['No findings', 'The review found nothing to flag in this pull request.'],
  in_progress: ['Review in progress', 'Findings appear here when the review finishes.'],
  failed: ['Review failed', 'The review did not finish, so it has no findings.'],
}

export default function ReviewPage() {
  const { reviewId = '' } = useParams()
  const { data: review, error, isPending, refetch } = useQuery(reviewQuery(reviewId))

  return (
    <>
      <Breadcrumbs items={[{ label: 'Reviews', to: '/' }, { label: review?.title ?? 'Review' }]} />
      {isPending ? (
        <DetailSkeleton label="Loading review…" />
      ) : error ? (
        <ErrorState title="Could not load this review" error={error} onRetry={() => refetch()} />
      ) : !review ? (
        <EmptyState title="Review not found" description="This review does not exist or was removed.">
          <Link to="/" className="text-sm font-medium text-accent underline underline-offset-4">
            Back to reviews
          </Link>
        </EmptyState>
      ) : (
        <>
          <h1 className="text-2xl font-semibold tracking-tight text-balance">
            {review.title} <span className="font-normal text-muted">#{review.number}</span>
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <span className="font-mono text-[13px]">{review.repo}</span>
            <StatusBadge status={review.status} />
            <time dateTime={review.updatedAt} title={formatDate(review.updatedAt)}>
              Updated {timeAgo(review.updatedAt)}
            </time>
          </div>

          <section className="mt-8">
            <h2 className="text-sm font-semibold">Summary</h2>
            <p className="mt-2 max-w-prose leading-relaxed">{review.summary}</p>
          </section>

          <section className="mt-8">
            <h2 className="mb-3 text-sm font-semibold">
              Findings <span className="font-normal text-muted tabular-nums">{review.findings.length}</span>
            </h2>
            {review.findings.length === 0 ? (
              <EmptyState title={noFindings[review.status][0]} description={noFindings[review.status][1]} />
            ) : (
              <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
                {review.findings.map((finding) => (
                  <FindingRow key={finding.id} finding={finding} />
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </>
  )
}
