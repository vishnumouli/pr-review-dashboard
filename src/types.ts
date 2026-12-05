export type ReviewStatus = 'reviewed' | 'in_progress' | 'failed'

export type Review = {
  id: string
  number: number
  title: string
  repo: string
  status: ReviewStatus
  summary: string
  findingsCount: number
  updatedAt: string
}

export type Severity = 'high' | 'medium' | 'low'

export type Finding = {
  id: string
  reviewId: string
  severity: Severity
  title: string
  summary: string
  explanation: string
  file: string
  startLine: number
  highlight: [number, number]
  code: string[]
}

export type ReviewDetail = Review & { findings: Finding[] }
