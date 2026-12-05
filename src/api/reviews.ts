import reviews from '../data/reviews.json'
import type { Review } from '../types'

const DELAY_MS = 700

async function respond<T>(data: T, empty: T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  const mock = new URLSearchParams(window.location.search).get('mock')
  if (mock === 'error') throw new Error('The review service did not respond.')
  return mock === 'empty' ? empty : data
}

export function listReviews(): Promise<Review[]> {
  return respond(reviews as Review[], [])
}
