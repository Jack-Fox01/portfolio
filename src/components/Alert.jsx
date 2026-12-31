import { useEffect, useRef } from 'react'

const TITLES = { success: 'All good!', error: 'Oops' }

export default function Alert({ type, message }) {
  const box = useRef(null)
  useEffect(() => box.current.focus(), [])
  return (
    <div className={`alert alert-${type}`} role="alert" tabIndex={-1} ref={box}>
      <p className="alert-title">{TITLES[type]}</p>
      <p>{message}</p>
    </div>
  )
}
