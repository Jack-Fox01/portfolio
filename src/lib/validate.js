export const EMPTY = { firstName: '', email: '', type: 'hireMe', comment: '' }
export const TYPES = {
  hireMe: 'Freelance project proposal',
  openSource: 'Open source consultancy session',
  other: 'Other',
}
export const MIN_COMMENT = 25

/** Returns an error message for each invalid field. An empty object means valid. */
export function validate({ firstName, email, comment }) {
  const errors = {}
  if (!firstName.trim()) errors.firstName = 'Required'
  if (!email.trim()) errors.email = 'Required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Invalid email address'
  if (!comment.trim()) errors.comment = 'Required'
  else if (comment.trim().length < MIN_COMMENT)
    errors.comment = `Must be at least ${MIN_COMMENT} characters`
  return errors
}
