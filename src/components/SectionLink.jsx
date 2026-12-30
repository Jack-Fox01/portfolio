/** An in-page link that scrolls smoothly, or jumps if the visitor prefers less motion. */
export default function SectionLink({ to, children, ...props }) {
  function go(event) {
    event.preventDefault()
    const section = document.getElementById(to)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: still ? 'auto' : 'smooth' })
    section.focus({ preventScroll: true })
    window.history.replaceState(null, '', `#${to}`)
  }
  return <a href={`#${to}`} onClick={go} {...props}>{children}</a>
}
