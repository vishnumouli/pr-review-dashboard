export default function ReviewListSkeleton() {
  return (
    <div aria-busy="true" className="divide-y divide-line rounded-lg border border-line bg-surface">
      <span className="sr-only">Loading reviews…</span>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} aria-hidden="true" className="flex animate-pulse items-center gap-6 px-5 py-4">
          <div className="flex-1 space-y-2">
            <div className="h-4 w-2/3 rounded bg-quiet" />
            <div className="h-3 w-32 rounded bg-quiet" />
          </div>
          <div className="hidden h-5 w-20 rounded-full bg-quiet sm:block" />
          <div className="hidden h-4 w-16 rounded bg-quiet sm:block" />
        </div>
      ))}
    </div>
  )
}
