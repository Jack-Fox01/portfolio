import { useState } from 'react'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** status is 'idle', 'sending', 'sent', 'demo' (checked but not sent) or 'failed'. */
export default function useSubmit(endpoint = import.meta.env.VITE_CONTACT_ENDPOINT) {
  const [status, setStatus] = useState('idle')

  async function submit(values) {
    setStatus('sending')
    let outcome
    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        outcome = response.ok ? 'sent' : 'failed'
      } else {
        await wait(600)
        outcome = 'demo'
      }
    } catch {
      outcome = 'failed'
    }
    setStatus(outcome)
    return outcome !== 'failed'
  }

  return { status, submit }
}
