import About from '../sections/About.jsx'
import Process from '../sections/Process.jsx'
import Contact from '../sections/Contact.jsx'
import PageHeader from '../components/PageHeader.jsx'

function Tentang() {
  return (
    <>
      <PageHeader
        eyebrow="Profil"
        title="Tentang Saya"
        lead="Sedikit cerita tentang saya dan tools yang biasa saya pakai."
      />
      <About />
      <Process />
      <Contact />
    </>
  )
}

export default Tentang
