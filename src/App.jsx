import Contact from './components/Contact.jsx'
import Header from './components/Header.jsx'
import Landing from './components/Landing.jsx'
import Projects from './components/Projects.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Landing />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
