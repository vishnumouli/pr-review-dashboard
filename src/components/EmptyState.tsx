import type { ReactNode } from 'react'

type Props = { title: string; description: string; children?: ReactNode }

export default function EmptyState({ title, description, children }: Props) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-surface px-6 py-14 text-center">
      <h2 className="font-medium">{title}</h2>
      <p className="mx-auto mt-1 max-w-sm text-sm text-muted">{description}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}
