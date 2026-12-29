const FULL_NAME = 'Mile High Gutter & Roofing'

/** Rewrite business-name mentions in a review quote to the full company name. */
export function normalizeReviewBusinessName(text) {
  const value = String(text || '')
  if (!value) return value
  return value
    .replace(/Mile High Gutters?\b(?!\s*&\s*Roofing)/gi, FULL_NAME)
    .replace(/Mile High\b(?!\s+Gutter)/gi, FULL_NAME)
}

export function normalizeReviewTestimonials(testimonials) {
  if (!Array.isArray(testimonials)) return testimonials
  return testimonials.map((item) => {
    if (!item || typeof item !== 'object') return item
    const next = { ...item }
    if (typeof next.quote === 'string') next.quote = normalizeReviewBusinessName(next.quote)
    if (typeof next.quoteHtml === 'string') next.quoteHtml = normalizeReviewBusinessName(next.quoteHtml)
    return next
  })
}

export function withNormalizedReviewNames(reviews) {
  if (!reviews || typeof reviews !== 'object') return reviews
  return {
    ...reviews,
    testimonials: normalizeReviewTestimonials(reviews.testimonials),
  }
}
