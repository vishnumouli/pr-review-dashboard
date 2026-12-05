export default function DetailSkeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" className="animate-pulse">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="space-y-3">
        <div className="h-7 w-2/3 rounded bg-quiet" />
        <div className="h-4 w-48 rounded bg-quiet" />
        <div className="mt-8 h-24 rounded-lg bg-quiet" />
        <div className="h-48 rounded-lg bg-quiet" />
      </div>
    </div>
  )
}
