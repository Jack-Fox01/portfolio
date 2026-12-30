import { useEffect, useState } from 'react'

const JITTER = 6

/** False while the visitor scrolls down, true when they scroll up or reach the top. */
export default function useHeaderVisible() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let last = window.scrollY
    function onScroll() {
      const y = Math.max(window.scrollY, 0)
      if (y > 80 && Math.abs(y - last) < JITTER) return
      setVisible(y <= 80 || y < last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return visible
}
