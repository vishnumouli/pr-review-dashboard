type Props = { title: string; error: Error; onRetry: () => void }

export default function ErrorState({ title, error, onRetry }: Props) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-6 py-10 text-center">
      <h2 className="font-medium text-red-900">{title}</h2>
      <p className="mt-1 text-sm text-red-800">{error.message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-md bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink/85"
      >
        Try again
      </button>
    </div>
  )
}
