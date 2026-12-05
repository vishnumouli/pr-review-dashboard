import type { ReviewStatus } from '../types'

const styles: Record<ReviewStatus, { label: string; badge: string; dot: string }> = {
  reviewed: { label: 'Reviewed', badge: 'bg-lime/40 text-accent', dot: 'bg-accent' },
  in_progress: { label: 'In progress', badge: 'bg-amber-100 text-amber-900', dot: 'bg-amber-500 animate-pulse' },
  failed: { label: 'Failed', badge: 'bg-red-50 text-red-800', dot: 'bg-red-600' },
}

export default function StatusBadge({ status }: { status: ReviewStatus }) {
  const { label, badge, dot } = styles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${badge}`}>
      <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </span>
  )
}
