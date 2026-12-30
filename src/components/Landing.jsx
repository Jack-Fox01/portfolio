import avatar from '../assets/jack-fox.jpg'
import SectionLink from './SectionLink.jsx'

export default function Landing() {
  return (
    <section className="landing" id="about" tabIndex={-1}>
      <div className="wrap landing-row">
        <img className="avatar" src={avatar} width="375" height="375" alt="Jack Fox, smiling" />
        <div>
          <h1>Jack Fox</h1>
          <p className="role">Junior software developer at Kyriakon</p>
          <p className="bio">I’m based in Scotland and trained with Codespace at Edinburgh College. I like building things people can use, from restaurant sites to a timer that argues with you.</p>
          <SectionLink to="projects" className="button">See my projects</SectionLink>
        </div>
      </div>
    </section>
  )
}
