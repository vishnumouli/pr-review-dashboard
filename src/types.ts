export type ReviewStatus = 'reviewed' | 'in_progress' | 'failed'

export type Review = {
  id: string
  number: number
  title: string
  repo: string
  status: ReviewStatus
  findingsCount: number
  updatedAt: string
}
