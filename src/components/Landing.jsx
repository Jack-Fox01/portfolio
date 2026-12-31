import avatar from '../assets/jack-fox.jpg'

export default function Landing() {
  return (
    <section className="landing">
      <img className="avatar" src={avatar} width="375" height="375" alt="Jack Fox, smiling" />
      <h1>Hello, I am Jack!</h1>
      <p className="bio">A frontend developer specialised in React</p>
    </section>
  )
}
