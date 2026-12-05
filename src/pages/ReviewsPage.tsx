import { useQuery } from '@tanstack/react-query'
import { listReviews } from '../api/reviews.ts'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import EmptyState from '../components/EmptyState.tsx'
import ErrorState from '../components/ErrorState.tsx'
import ReviewListSkeleton from '../components/ReviewListSkeleton.tsx'
import ReviewRow from '../components/ReviewRow.tsx'

export default function ReviewsPage() {
  const { data, error, isPending, refetch } = useQuery({ queryKey: ['reviews'], queryFn: listReviews })

  return (
    <>
      <Breadcrumbs items={[{ label: 'Reviews' }]} />
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reviews</h1>
          <p className="mt-1 text-sm text-muted">Code review results for recent pull requests.</p>
        </div>
        {data && data.length > 0 && <p className="shrink-0 text-sm text-muted tabular-nums">{data.length} reviews</p>}
      </div>

      {isPending ? (
        <ReviewListSkeleton />
      ) : error ? (
        <ErrorState title="Could not load reviews" error={error} onRetry={() => refetch()} />
      ) : data.length === 0 ? (
        <EmptyState
          title="No reviews yet"
          description="Reviews appear here after a pull request is opened in a connected repository."
        />
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {data.map((review) => (
            <ReviewRow key={review.id} review={review} />
          ))}
        </ul>
      )}
    </>
  )
}
