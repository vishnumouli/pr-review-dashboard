type Props = { file: string; startLine: number; code: string[]; highlight: [number, number] }

export default function CodeSnippet({ file, startLine, code, highlight: [from, to] }: Props) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-surface">
      <figcaption className="flex justify-between gap-4 border-b border-line bg-quiet px-4 py-2 font-mono text-xs text-muted">
        <span className="truncate">{file}</span>
        <span className="shrink-0">{from === to ? `Line ${from}` : `Lines ${from}–${to}`}</span>
      </figcaption>
      <pre tabIndex={0} className="overflow-x-auto py-2 font-mono text-[13px] leading-6 focus-visible:-outline-offset-2">
        <code className="block min-w-max">
          {code.map((line, i) => {
            const number = startLine + i
            const cited = number >= from && number <= to
            return (
              <span key={number} className={`flex ${cited ? 'bg-lime/35 shadow-[inset_3px_0] shadow-accent' : ''}`}>
                <span aria-hidden="true" className="w-12 shrink-0 pr-4 text-right text-muted select-none">
                  {number}
                </span>
                <span className="pr-6">{line || ' '}</span>
              </span>
            )
          })}
        </code>
      </pre>
    </figure>
  )
}
