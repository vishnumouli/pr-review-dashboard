import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router'
import { reviewQuery } from '../api/reviews.ts'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import CodeSnippet from '../components/CodeSnippet.tsx'
import DetailSkeleton from '../components/DetailSkeleton.tsx'
import EmptyState from '../components/EmptyState.tsx'
import ErrorState from '../components/ErrorState.tsx'
import SeverityBadge from '../components/SeverityBadge.tsx'

export default function FindingPage() {
  const { reviewId = '', findingId } = useParams()
  const { data: review, error, isPending, refetch } = useQuery(reviewQuery(reviewId))
  const finding = review?.findings.find((item) => item.id === findingId)
  const backTo = review ? { to: `/reviews/${reviewId}`, label: 'Back to review' } : { to: '/', label: 'Back to reviews' }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Reviews', to: '/' },
          { label: review?.title ?? 'Review', to: `/reviews/${reviewId}` },
          { label: finding?.title ?? 'Finding' },
        ]}
      />
      {isPending ? (
        <DetailSkeleton label="Loading finding…" />
      ) : error ? (
        <ErrorState title="Could not load this finding" error={error} onRetry={() => refetch()} />
      ) : !finding ? (
        <EmptyState title="Finding not found" description="This finding does not exist or was removed.">
          <Link to={backTo.to} className="text-sm font-medium text-accent underline underline-offset-4">
            {backTo.label}
          </Link>
        </EmptyState>
      ) : (
        <article>
          <SeverityBadge severity={finding.severity} />
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-balance">{finding.title}</h1>

          <section className="mt-8">
            <h2 className="text-sm font-semibold">Explanation</h2>
            <p className="mt-2 max-w-prose leading-relaxed">{finding.explanation}</p>
          </section>

          <section className="mt-8">
            <h2 className="mb-3 text-sm font-semibold">Cited code</h2>
            <CodeSnippet
              file={finding.file}
              startLine={finding.startLine}
              code={finding.code}
              highlight={finding.highlight}
            />
          </section>
        </article>
      )}
    </>
  )
}
