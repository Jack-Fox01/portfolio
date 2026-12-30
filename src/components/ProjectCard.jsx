const External = ({ href, title, children }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}<span className="hidden"> for {title} (opens in a new tab)</span>
  </a>
)

export default function ProjectCard({ title, tech, text, image, alt, code, live }) {
  return (
    <li className="card">
      <img src={image} alt={alt} width="1200" height="750" loading="lazy" />
      <div className="card-body">
        <h3>{title}</h3>
        <p className="tech">{tech}</p>
        <p>{text}</p>
        <p className="card-links">
          {live && <External href={live} title={title}>Live site</External>}
          <External href={code} title={title}>Code</External>
        </p>
      </div>
    </li>
  )
}
