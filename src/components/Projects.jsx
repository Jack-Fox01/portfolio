import { PROJECTS } from '../lib/content.js'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  return (
    <section className="projects" id="projects" tabIndex={-1}>
      <div className="wrap">
        <h2>Featured projects</h2>
        <ul className="grid">
          {PROJECTS.map((project) => <ProjectCard key={project.title} {...project} />)}
        </ul>
      </div>
    </section>
  )
}
