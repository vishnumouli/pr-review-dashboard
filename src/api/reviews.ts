import { queryOptions } from '@tanstack/react-query'
import findingsData from '../data/findings.json'
import reviewsData from '../data/reviews.json'
import type { Finding, Review, ReviewDetail } from '../types'

const DELAY_MS = 700
const findings = findingsData as Finding[]
const reviews: Review[] = (reviewsData as Omit<Review, 'findingsCount'>[]).map((review) => ({
  ...review,
  findingsCount: findings.filter((finding) => finding.reviewId === review.id).length,
}))

async function respond<T>(data: T, empty: T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  const mock = new URLSearchParams(window.location.search).get('mock')
  if (mock === 'error') throw new Error('The review service did not respond.')
  return mock === 'empty' ? empty : data
}

export function listReviews(): Promise<Review[]> {
  return respond(reviews, [])
}

export function getReview(id: string): Promise<ReviewDetail | null> {
  const review = reviews.find((item) => item.id === id)
  if (!review) return respond(null, null)
  const detail = { ...review, findings: findings.filter((finding) => finding.reviewId === id) }
  return respond(detail, { ...detail, findings: [] })
}

export const reviewQuery = (id: string) => queryOptions({ queryKey: ['review', id], queryFn: () => getReview(id) })
