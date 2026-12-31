import useHeaderVisible from '../hooks/useHeaderVisible.js'
import { SOCIALS } from '../lib/content.js'
import SectionLink from './SectionLink.jsx'

const ICONS = {
  github: 'M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z',
  linkedin: 'M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zm1.8 13.1H3.6V9h3.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z',
  medium: 'M6.8 5.2a6.8 6.8 0 1 0 0 13.6 6.8 6.8 0 0 0 0-13.6zM17.3 5.6c-1.9 0-3.4 2.9-3.4 6.4s1.5 6.4 3.4 6.4 3.4-2.9 3.4-6.4-1.5-6.4-3.4-6.4zM22.8 6.3c-.7 0-1.2 2.5-1.2 5.7s.5 5.7 1.2 5.7S24 15.2 24 12s-.5-5.7-1.2-5.7z',
  stackoverflow: 'M18.2 21.9v-6.4h2.1V24H1.1v-8.5h2.1v6.4zM5.3 19.7h10.8v-2.1H5.3zM5.6 14.9l10.5 2.2.4-2.1L6 12.8zM7 9.9l9.7 4.5.9-1.9-9.7-4.6zM9.6 5.1l8.3 6.9 1.3-1.6L11 3.5zM15 0l-1.7 1.3 6.4 8.6 1.7-1.3z',
  x: 'M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9zM17.6 20.6h2L6.5 3.2H4.3z',
}

export default function Header() {
  const visible = useHeaderVisible()
  return (
    <header className={visible ? 'header' : 'header header-hidden'}>
      <div className="wrap header-row">
        <nav aria-label="Social media">
          {SOCIALS.map(({ id, label, url }) => (
            <a className="social" key={id} href={url} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[id]} /></svg>
            </a>
          ))}
        </nav>
        <nav aria-label="Page sections">
          <SectionLink to="projects">Projects</SectionLink>
          <SectionLink to="contact">Contact Me</SectionLink>
        </nav>
      </div>
    </header>
  )
}
