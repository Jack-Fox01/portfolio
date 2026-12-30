export const EMPTY = { name: '', email: '', type: 'work', message: '' }
export const TYPES = { work: 'A job or placement', project: 'A project', other: 'Something else' }
export const MIN_MESSAGE = 25

/** Returns an error message for each invalid field. An empty object means valid. */
export function validate({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Enter your name.'
  if (!email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = 'Enter a full email address, like name@example.com.'
  if (!message.trim()) errors.message = 'Write a message.'
  else if (message.trim().length < MIN_MESSAGE)
    errors.message = `Write at least ${MIN_MESSAGE} characters.`
  return errors
}
