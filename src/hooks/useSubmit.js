import { useState } from 'react'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** True while no real server is set. Messages are then simulated, not delivered. */
export const IS_SIMULATED = !ENDPOINT

async function send(values) {
  if (IS_SIMULATED) {
    // Stand-in for a server: slow to reply, and it fails half the time.
    await wait(1500)
    if (Math.random() < 0.5) throw new Error('Simulated failure')
    return
  }
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  })
  if (!response.ok) throw new Error(`Server replied ${response.status}`)
}

export default function useSubmit() {
  const [isLoading, setLoading] = useState(false)
  const [response, setResponse] = useState(null)

  /** Resolves to { type: 'success' | 'error', message } and keeps it in response. */
  async function submit(values) {
    setLoading(true)
    setResponse(null)
    let result
    try {
      await send(values)
      result = {
        type: 'success',
        message: `Thanks for your submission ${values.firstName}, we will get back to you shortly!`,
      }
    } catch {
      result = { type: 'error', message: 'Something went wrong, please try again later' }
    }
    setLoading(false)
    setResponse(result)
    return result
  }

  return { isLoading, response, submit }
}
