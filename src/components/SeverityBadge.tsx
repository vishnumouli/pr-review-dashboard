import type { Severity } from '../types'

const styles: Record<Severity, string> = {
  high: 'border-red-200 bg-red-50 text-red-800',
  medium: 'border-amber-200 bg-amber-50 text-amber-900',
  low: 'border-line bg-quiet text-muted',
}

export default function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span className={`inline-block rounded border px-1.5 py-0.5 text-xs font-medium capitalize ${styles[severity]}`}>
      {severity}
    </span>
  )
}
