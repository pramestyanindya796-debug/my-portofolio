import Navbar from './sections/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import Stats from './sections/Stats.jsx'
import Projects from './sections/Projects.jsx'
import About from './sections/About.jsx'
import Process from './sections/Process.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats/>
        <Projects/>
        <About/>
        <Process/>
        <Contact/>
        <Footer />
      </main>
    </>
  )
}

export default App