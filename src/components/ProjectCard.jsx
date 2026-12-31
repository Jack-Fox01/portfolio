export default function ProjectCard({ title, description, image, alt, url }) {
  return (
    <li className="card">
      <img src={image} alt={alt} width="1200" height="750" decoding="async" />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={url} target="_blank" rel="noreferrer" aria-label={`See more about ${title} (opens in a new tab)`}>
          See more
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M10.5 4.5 16 10l-5.5 5.5" /></svg>
        </a>
      </div>
    </li>
  )
}
